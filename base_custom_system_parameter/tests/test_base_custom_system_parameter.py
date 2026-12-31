# Copyright 2024 OpenSynergy Indonesia
# Copyright 2024 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestBaseCustomSystemParameter(YamlTransactionCase):
    """Scenario tests of the ``base.custom_system_parameter`` model."""

    def test_base_custom_system_parameter(self):
        """Run the CRUD and uniqueness scenarios of custom parameters."""
        self.run_yaml_scenario("test_data_base_custom_system_parameter.yaml")
