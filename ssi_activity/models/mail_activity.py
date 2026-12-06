# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo import fields, models

# Same values as ``crm.stage.AVAILABLE_PRIORITIES``. They are copied here so
# that this module does not depend on ``crm``.
AVAILABLE_PRIORITIES = [
    ("0", "Low"),
    ("1", "Medium"),
    ("2", "High"),
    ("3", "Very High"),
]


class MailActivity(models.Model):
    _name = "mail.activity"
    _inherit = [
        "mail.activity",
    ]

    priority = fields.Selection(
        string="Priority",
        selection=AVAILABLE_PRIORITIES,
        default=AVAILABLE_PRIORITIES[0][0],
        index=True,
        required=False,
        help="Priority of the activity, shown as stars. "
        "Low is the default; Very High is the most urgent.",
    )
