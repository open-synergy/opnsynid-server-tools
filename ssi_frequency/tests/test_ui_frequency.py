# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiFrequency(HttpSavepointCase):
    """Tour tests for the ``frequency`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Prepare the records and sequence data the tours need."""
        super().setUpClass()
        cls._create_sequence_template()
        cls.env["frequency"].create(
            {
                "name": "TOUR FREQ EDIT",
                "code": "/",
                "interval_type": "daily",
            }
        )
        cls.env["frequency"].create(
            {
                "name": "TOUR FREQ DELETE",
                "code": "TOURFQDEL",
                "interval_type": "daily",
            }
        )
        cls.env["frequency"].create(
            {
                "name": "TOUR FREQ DEACTIVATE",
                "code": "TOURFQDEA",
                "interval_type": "daily",
            }
        )
        cls.env["frequency"].create(
            {
                "name": "TOUR FREQ ACTIVATE",
                "code": "TOURFQACT",
                "interval_type": "daily",
                "active": False,
            }
        )

    @classmethod
    def _create_sequence_template(cls):
        """Provide the sequence template used by Generate Code."""
        sequence = cls.env["ir.sequence"].create(
            {
                "name": "TOUR frequency Code Sequence",
                "code": "ssi_frequency.tour.frequency",
                "prefix": "TOURSEQFQ",
                "padding": 4,
            }
        )
        cls.env["sequence.template"].create(
            {
                "name": "TOUR frequency Sequence Template",
                "model_id": cls.env["ir.model"]._get_id("frequency"),
                "sequence_field_id": cls.env["ir.model.fields"]
                ._get("frequency", "code")
                .id,
                "date_field_id": cls.env["ir.model.fields"]
                ._get("frequency", "create_date")
                .id,
                "sequence_selection_method": "use_sequence",
                "sequence_id": sequence.id,
            }
        )

    def test_create(self):
        """Run the create tour for ``frequency``.

        IK: docs/frequency/01-create.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_create",
            login="admin",
        )

    def test_edit(self):
        """Run the edit tour for ``frequency``.

        IK: docs/frequency/02-edit.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_edit",
            login="admin",
        )

    def test_delete(self):
        """Run the delete tour for ``frequency``.

        IK: docs/frequency/03-delete.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_delete",
            login="admin",
        )

    def test_deactivate(self):
        """Run the deactivate tour for ``frequency``.

        IK: docs/frequency/04-deactivate.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_deactivate",
            login="admin",
        )

    def test_activate(self):
        """Run the activate tour for ``frequency``.

        IK: docs/frequency/05-activate.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_activate",
            login="admin",
        )
