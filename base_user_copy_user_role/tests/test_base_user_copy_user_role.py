# Copyright 2024 OpenSynergy Indonesia
# Copyright 2024 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestBaseUserCopyUserRole(YamlTransactionCase):
    """Scenarios of the ``base.copy_user_role`` wizard."""

    def test_copy_user_role(self):
        """Run the copy user role scenario."""
        self.run_yaml_scenario("test_data_base_user_copy_user_role.yaml")
