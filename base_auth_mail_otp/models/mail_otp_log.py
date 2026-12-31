# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo import api, fields, models
from odoo.osv import expression


class MailOtpLog(models.Model):
    """
    Represents an audit entry of the email OTP login step.
    One entry is written whenever a code is sent, accepted, rejected or
    when a challenge gets locked.
    """

    _name = "mail_otp_log"
    _description = "Email OTP Log"
    _order = "id desc"

    user_id = fields.Many2one(
        comodel_name="res.users",
        string="User",
        required=True,
        ondelete="cascade",
        index=True,
        help="User the event belongs to.",
    )
    challenge_id = fields.Many2one(
        comodel_name="mail_otp_challenge",
        string="Challenge",
        ondelete="set null",
        help="Challenge the event belongs to.",
    )
    event = fields.Selection(
        string="Event",
        selection=[
            ("sent", "Code Sent"),
            ("success", "Success"),
            ("failure", "Failure"),
            ("locked", "Locked"),
        ],
        required=True,
        help=(
            "Code Sent = a code was emailed, "
            "Success = the correct code was entered, "
            "Failure = a wrong or expired code was entered, "
            "Locked = the challenge was locked."
        ),
    )
    ip_address = fields.Char(
        string="IP Address",
        help="IP address of the request that caused the event.",
    )
    user_agent = fields.Char(
        string="User Agent",
        help="Browser user agent of the request that caused the event.",
    )
    note = fields.Char(
        string="Note",
        help="Short free text with extra information about the event.",
    )

    def name_get(self):
        """Show the user, the event and the creation date of each entry.

        :return: list of ``(id, name)`` tuples
        """
        labels = dict(self._fields["event"]._description_selection(self.env))
        result = []
        for record in self:
            name = "%s - %s - %s" % (
                record.user_id.display_name,
                labels.get(record.event),
                fields.Datetime.to_string(record.create_date),
            )
            result.append((record.id, name))
        return result

    @api.model
    def _name_search(
        self, name, args=None, operator="ilike", limit=100, name_get_uid=None
    ):
        """Search records by the name of their user.

        A negative operator or an empty name is left to the standard search.

        :param name: text typed in the many2one field
        :param args: optional extra search domain
        :param operator: comparison operator applied to the user name
        :param limit: maximum number of records to return
        :param name_get_uid: user used to check the access rights
        :return: the ids found, as returned by ``_search``
        """
        if not name or operator in expression.NEGATIVE_TERM_OPERATORS:
            return super()._name_search(
                name,
                args=args,
                operator=operator,
                limit=limit,
                name_get_uid=name_get_uid,
            )
        domain = [("user_id.name", operator, name)]
        return self._search(
            expression.AND([domain, args or []]),
            limit=limit,
            access_rights_uid=name_get_uid,
        )

    @api.model
    def _add_log(self, user, challenge, event, note=False):
        """Write one audit entry.

        :param user: ``res.users`` the event belongs to
        :param challenge: ``mail_otp_challenge`` record, may be empty
        :param event: one of ``sent``, ``success``, ``failure``, ``locked``
        :param note: optional short text
        :return: the created ``mail_otp_log`` record
        """
        values = self.env["mail_otp_challenge"]._mail_otp_request_info()
        values.update(
            {
                "user_id": user.id,
                "challenge_id": challenge.id if challenge else False,
                "event": event,
                "note": note,
            }
        )
        return self.sudo().create(values)
