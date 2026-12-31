# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiBasePublicHoliday(HttpSavepointCase):
    """Tour tests for the ``base.public.holiday`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the countries and calendars required by the tours."""
        super().setUpClass()
        country_model = cls.env["res.country"]
        holiday_model = cls.env["base.public.holiday"]
        country_model.create({"name": "Tourland Create", "code": "QA"})
        cls.country_edit = country_model.create({"name": "Tourland Edit", "code": "QB"})
        cls.country_delete = country_model.create(
            {"name": "Tourland Delete", "code": "QC"}
        )
        cls.country_import = country_model.create(
            {"name": "Tourland Import", "code": "QD"}
        )
        holiday_model.create(
            {
                "year": 2092,
                "country_id": cls.country_edit.id,
                "line_ids": [
                    (0, 0, {"name": "Tour Original Holiday", "date": "2092-01-01"})
                ],
            }
        )
        holiday_model.create({"year": 2093, "country_id": cls.country_delete.id})
        holiday_model.create({"year": 2094, "country_id": cls.country_import.id})

    def test_create(self):
        """Run the create tour for ``base.public.holiday``.

        IK: docs/base_public_holiday/01-create.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_public_holiday_base_public_holiday_create",
            login="admin",
        )

    def test_edit(self):
        """Run the edit tour for ``base.public.holiday``.

        IK: docs/base_public_holiday/02-edit.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_public_holiday_base_public_holiday_edit",
            login="admin",
        )

    def test_delete(self):
        """Run the delete tour for ``base.public.holiday``.

        IK: docs/base_public_holiday/03-delete.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_public_holiday_base_public_holiday_delete",
            login="admin",
        )

    def test_import_ics(self):
        """Run the import wizard tour for ``base.public.holiday``.

        The file selection and the Import click are not executed because a
        tour cannot attach a file; the wizard is opened and cancelled.

        IK: docs/base_public_holiday/04-import-ics.md
        """
        self.start_tour(
            "/web?debug=1",
            "base_public_holiday_base_public_holiday_import_ics",
            login="admin",
        )
