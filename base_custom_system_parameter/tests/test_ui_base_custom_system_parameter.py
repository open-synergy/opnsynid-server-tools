# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiBaseCustomSystemParameter(HttpSavepointCase):
    """Tour tests of the custom system parameter work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the parameters edited and deleted by the tours."""
        super().setUpClass()
        cls.env["base.custom_system_parameter"].create(
            [
                {"key": "tour.parameter.edit", "value": "TOUR-VALUE-BEFORE"},
                {"key": "tour.parameter.delete", "value": "TOUR-VALUE-DELETE"},
            ]
        )

    def test_create(self):
        """Run the create tour of custom system parameters.

        IK: docs/base_custom_system_parameter/01-create.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_custom_system_parameter_base_custom_system_parameter_create",
            login="admin",
        )

    def test_edit(self):
        """Run the edit tour of custom system parameters.

        IK: docs/base_custom_system_parameter/02-edit.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_custom_system_parameter_base_custom_system_parameter_edit",
            login="admin",
        )

    def test_delete(self):
        """Run the delete tour of custom system parameters.

        IK: docs/base_custom_system_parameter/03-delete.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_custom_system_parameter_base_custom_system_parameter_delete",
            login="admin",
        )
