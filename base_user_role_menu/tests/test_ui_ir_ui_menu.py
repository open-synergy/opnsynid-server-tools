# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiIrUiMenu(HttpSavepointCase):
    """Tour tests for the ``ir.ui.menu`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the user role and the menu item required by the tour."""
        super().setUpClass()
        cls.env["res.users.role"].create({"name": "TOUR Menu Role"})
        # Negative sequence keeps the menu on the first page of the list.
        cls.env["ir.ui.menu"].create(
            {"name": "TOUR Menu Role Groups", "sequence": -1000}
        )

    def test_set_menu_role_groups(self):
        """Run the set role groups tour for ``ir.ui.menu``.

        IK: docs/ir_ui_menu/01-set-menu-role-groups.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_user_role_menu_ir_ui_menu_set_menu_role_groups",
            login="admin",
        )
