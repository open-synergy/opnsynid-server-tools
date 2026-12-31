# Copyright 2024 OpenSynergy Indonesia
# Copyright 2024 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from datetime import date

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestTestBaseDuration(YamlTransactionCase):
    """Scenario tests for ``test.base_duration``."""

    def test_test_base_duration(self):
        """Run the create and onchange scenarios of ``test.base_duration``."""
        self.run_yaml_scenario("test_data_test_base_duration.yaml")

    def test_get_duration_no_days(self):
        """Assert a zero-day duration returns the input date unchanged.

        Pure Python - trigger P1 (L-01: the ``call`` action discards the
        return value, so YAML cannot assert it).
        """
        duration = self.env["base.duration"].create(
            {
                "name": "Zero Days",
                "code": "/",
                "number_of_days": 0,
                "include_weekend": False,
                "include_public_holiday": False,
            }
        )
        result = duration.get_duration(date_value=date(2024, 3, 15))
        self.assertEqual(result, date(2024, 3, 15))
