# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

from lxml import etree

from odoo import api, fields, models


class BaseCopyUserAccess(models.TransientModel):
    """Copy the access groups of one user to the selected users."""

    _name = "base.copy_user_access"
    _description = "Wizard Copy User Access"

    user_id = fields.Many2one(string="User", comodel_name="res.users", required=True)

    @api.model
    def fields_view_get(
        self, view_id=None, view_type="form", toolbar=False, submenu=False
    ):
        """Exclude the selected users from the ``user_id`` choices.

        :param view_id: id of the requested view.
        :param view_type: type of the requested view.
        :param toolbar: whether to include the toolbar actions.
        :param submenu: whether to include the submenu.
        :return: the view description with the patched ``arch``.
        """
        res = super(BaseCopyUserAccess, self).fields_view_get(
            view_id=view_id, view_type=view_type, toolbar=toolbar, submenu=submenu
        )
        doc = etree.XML(res["arch"])
        for node in doc.xpath("//field[@name='user_id']"):
            active_ids = self._context.get("active_ids")
            domain = "[('id', 'not in', " + str(active_ids) + ")]"
            node.set("domain", domain)
        res["arch"] = etree.tostring(doc)
        return res

    def copy_access_right(self):
        """Replace the groups of the selected users with those of ``user_id``.

        The selected users are read from ``active_ids`` in the context.

        :return: the action closing the wizard dialog.
        """
        res = []
        self.ensure_one()

        obj_user = self.env["res.users"]

        context = self._context
        record_id = context["active_ids"]

        user = obj_user.browse(self.user_id.id)

        for group in user.groups_id:
            res.append(group.id)

        for data in record_id:
            user_id = obj_user.browse(data)
            vals = {
                "groups_id": [(6, 0, res)],
            }

            user_id.write(vals)

        return {"type": "ir.actions.act_window_close"}
