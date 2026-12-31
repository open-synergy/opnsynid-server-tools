# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

from lxml import etree

from odoo import api, fields, models


class BaseCopyUserRole(models.TransientModel):
    """Copy the role lines of one user to the selected users.

    Opened from the *Action* menu of ``res.users``. The selected records
    (``active_ids``) are the targets and ``user_id`` is the source. Every
    existing role line of a target is replaced by the source's role lines.
    """

    _name = "base.copy_user_role"
    _description = "Copy User Role"

    user_id = fields.Many2one(string="User", comodel_name="res.users", required=True)

    @api.model
    def fields_view_get(
        self, view_id=None, view_type="form", toolbar=False, submenu=False
    ):
        """Exclude the target users from the ``user_id`` choices.

        Overridden so the form cannot offer one of the selected users
        (``active_ids`` in context) as the source of its own roles.

        :param view_id: id of the view to read
        :param view_type: type of the view to read
        :param toolbar: whether to include the toolbar actions
        :param submenu: unused, kept for the core signature
        :return: dict describing the view, with the patched ``arch``
        """
        res = super().fields_view_get(
            view_id=view_id, view_type=view_type, toolbar=toolbar, submenu=submenu
        )
        doc = etree.XML(res["arch"])
        for node in doc.xpath("//field[@name='user_id']"):
            active_ids = self._context.get("active_ids")
            domain = "[('id', 'not in', " + str(active_ids) + ")]"
            node.set("domain", domain)
        res["arch"] = etree.tostring(doc)
        return res

    def copy_role(self):
        """Replace the role lines of the selected users with the source's.

        The users in ``active_ids`` first lose all their role lines, then
        receive a copy of each role line of ``user_id``, including its
        validity dates.

        :return: action closing the wizard dialog
        """
        self.ensure_one()

        obj_user = self.env["res.users"]

        context = self._context
        record_id = context["active_ids"]

        user_src = obj_user.browse(self.user_id.id)

        for data in record_id:
            user_dest = obj_user.browse(data)
            if user_dest.role_line_ids:
                user_dest.role_line_ids.unlink()
            for role_line in user_src.role_line_ids:
                vals = {
                    "role_line_ids": [
                        (
                            0,
                            0,
                            {
                                "role_id": role_line.role_id.id,
                                "date_from": role_line.date_from,
                                "date_to": role_line.date_to,
                                "is_enabled": role_line.is_enabled,
                            },
                        )
                    ],
                }
                user_dest.write(vals)

        return {"type": "ir.actions.act_window_close"}
