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

    def test_display_name_of_several_calendars(self):
        """Compute the names of several calendars created in one batch.

        Pure Python (P1, L-01): the assertion targets the display name.
        """
        country = self.env["res.country"].create(
            {"name": "Tourland Batch", "code": "XB"}
        )
        holidays = self.env["base.public.holiday"].create(
            [
                {"year": 2061, "country_id": country.id},
                {"year": 2062},
            ]
        )
        holidays.flush()
        self.assertEqual(
            holidays.mapped("display_name"), ["2061 (Tourland Batch)", "2062"]
        )
