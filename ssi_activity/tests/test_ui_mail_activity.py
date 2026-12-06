# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

# HttpSavepointCase - NOT HttpCase. On 14.0 only the savepoint variant
# provides ``cls.env`` in ``setUpClass``.
from odoo.tests import HttpSavepointCase, tagged

# Contacts is not a dependency of the module, so its menu may be missing; the
# tours open the same list through the action of the menu.
START_URL = "/web#action=base.action_partner_form&view_type=list"


@tagged("post_install", "-at_install")
class TestUiMailActivity(HttpSavepointCase):
    """Tour tests for the ``mail_activity`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the contacts the tours work on, and one activity."""
        super().setUpClass()
        # IK Pre-Condition is prepared here, NOT by clicking through the UI.
        cls.schedule_partner = cls.env["res.partner"].create(
            {"name": "Tour Schedule Activity Partner"}
        )
        cls.priority_partner = cls.env["res.partner"].create(
            {"name": "Tour Priority Activity Partner"}
        )
        cls.env["mail.activity"].create(
            {
                "res_model_id": cls.env.ref("base.model_res_partner").id,
                "res_id": cls.priority_partner.id,
                "activity_type_id": cls.env.ref("mail.mail_activity_data_todo").id,
                "user_id": cls.env.ref("base.user_admin").id,
                "summary": "Tour Star Activity",
                "priority": "1",
            }
        )

    def test_schedule(self):
        """Run the schedule tour for ``mail_activity``.

        IK: docs/mail_activity/01-schedule.md
        """
        self.start_tour(
            START_URL,
            "ssi_activity_mail_activity_schedule",
            login="admin",
        )

    def test_set_priority(self):
        """Run the set priority tour for ``mail_activity``.

        IK: docs/mail_activity/02-set-priority.md
        """
        self.start_tour(
            START_URL,
            "ssi_activity_mail_activity_set_priority",
            login="admin",
        )
