# Copyright 2024 OpenSynergy Indonesia
# Copyright 2024 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestBasePublicHoliday(YamlTransactionCase):
    """Cover creating public holiday years and their holiday lines."""

    def test_base_public_holiday(self):
        """Run the holiday year and holiday line creation scenarios."""
        self.run_yaml_scenario("test_data_base_public_holiday.yaml")
