# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestUserGroupSection(YamlTransactionCase):
    """Test CRUD of ``user_group_section``."""

    def test_user_group_section(self):
        """Run the CRUD scenarios for user group sections."""
        self.run_yaml_scenario("test_data_user_group_section.yaml")
