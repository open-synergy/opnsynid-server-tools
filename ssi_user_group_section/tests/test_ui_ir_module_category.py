# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiIrModuleCategory(HttpSavepointCase):
    """Tour tests for the ``ir.module.category`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the section and the category used by the tour."""
        super().setUpClass()
        cls.env["user_group_section"].create(
            {"name": "TOUR Section Assign", "code": "/"}
        )
        cls.env["ir.module.category"].create({"name": "000 TOUR Category"})

    def test_assign_section(self):
        """Run the assign section tour.

        IK: docs/ir_module_category/01-assign-section.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_user_group_section_ir_module_category_assign_section",
            login="admin",
        )
