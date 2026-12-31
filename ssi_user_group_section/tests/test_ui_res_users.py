# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiResUsers(HttpSavepointCase):
    """Tour tests for the ``res.users`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the user and a group whose category has no section."""
        super().setUpClass()
        category = cls.env["ir.module.category"].create(
            {"name": "000 TOUR Other Category"}
        )
        cls.env["res.groups"].create(
            {"name": "000 TOUR Other Group", "category_id": category.id}
        )
        cls.env["res.users"].with_context(no_reset_password=True).create(
            {"name": "000 TOUR User", "login": "tour_other_groups"}
        )

    def test_assign_other_groups(self):
        """Run the assign other groups tour.

        IK: docs/res_users/01-assign-other-groups.md
        """
        self.start_tour(
            "/web",
            "ssi_user_group_section_res_users_assign_other_groups",
            login="admin",
        )
