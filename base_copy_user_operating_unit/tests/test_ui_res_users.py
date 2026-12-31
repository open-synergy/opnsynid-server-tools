# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

# HttpSavepointCase, not HttpCase: HttpCase has no ``cls.env`` in 14.0.
from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiResUsers(HttpSavepointCase):
    """Tour tests for the ``res.users`` Operating Unit work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the Operating Unit and the source and target users."""
        super().setUpClass()
        operating_unit = cls.env["operating.unit"].create(
            {
                "name": "TOUR Operating Unit",
                "code": "TOUR-OU",
                "partner_id": cls.env.ref("base.main_partner").id,
            }
        )
        users = cls.env["res.users"].with_context(no_reset_password=True)
        users.create(
            {
                "name": "TOUR OU Source",
                "login": "tour_ou_source",
                "assigned_operating_unit_ids": [(6, 0, operating_unit.ids)],
                "default_operating_unit_id": operating_unit.id,
            }
        )
        users.create({"name": "TOUR OU Target", "login": "tour_ou_target"})

    def test_copy_user_operating_unit(self):
        """Run the copy User Operating Unit tour.

        IK: docs/res_users/01-copy-user-operating-unit.md
        """
        self.start_tour(
            "/web",
            "base_copy_user_operating_unit_res_users_copy_operating_unit",
            login="admin",
        )
