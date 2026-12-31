# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiFrequencySet(HttpSavepointCase):
    """Tour tests for the ``frequency_set`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Prepare the records and sequence data the tours need."""
        super().setUpClass()
        cls._create_sequence_template()
        cls.env["frequency"].create(
            {
                "name": "TOUR SET RULE ONE",
                "code": "TOURSR1",
                "interval_type": "daily",
            }
        )
        cls.env["frequency"].create(
            {
                "name": "TOUR SET RULE TWO",
                "code": "TOURSR2",
                "interval_type": "daily",
            }
        )
        cls.env["frequency_set"].create(
            {
                "name": "TOUR SET EDIT",
                "code": "/",
            }
        )
        cls.env["frequency_set"].create(
            {
                "name": "TOUR SET DELETE",
                "code": "TOURSTDEL",
            }
        )
        cls.env["frequency_set"].create(
            {
                "name": "TOUR SET DEACTIVATE",
                "code": "TOURSTDEA",
            }
        )
        cls.env["frequency_set"].create(
            {
                "name": "TOUR SET ACTIVATE",
                "code": "TOURSTACT",
                "active": False,
            }
        )

    @classmethod
    def _create_sequence_template(cls):
        """Provide the sequence template used by Generate Code."""
        sequence = cls.env["ir.sequence"].create(
            {
                "name": "TOUR frequency_set Code Sequence",
                "code": "ssi_frequency.tour.frequency_set",
                "prefix": "TOURSEQFS",
                "padding": 4,
            }
        )
        cls.env["sequence.template"].create(
            {
                "name": "TOUR frequency_set Sequence Template",
                "model_id": cls.env["ir.model"]._get_id("frequency_set"),
                "sequence_field_id": cls.env["ir.model.fields"]
                ._get("frequency_set", "code")
                .id,
                "date_field_id": cls.env["ir.model.fields"]
                ._get("frequency_set", "create_date")
                .id,
                "sequence_selection_method": "use_sequence",
                "sequence_id": sequence.id,
            }
        )

    def test_create(self):
        """Run the create tour for ``frequency_set``.

        IK: docs/frequency_set/01-create.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_set_create",
            login="admin",
        )

    def test_edit(self):
        """Run the edit tour for ``frequency_set``.

        IK: docs/frequency_set/02-edit.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_set_edit",
            login="admin",
        )

    def test_delete(self):
        """Run the delete tour for ``frequency_set``.

        IK: docs/frequency_set/03-delete.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_set_delete",
            login="admin",
        )

    def test_deactivate(self):
        """Run the deactivate tour for ``frequency_set``.

        IK: docs/frequency_set/04-deactivate.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_set_deactivate",
            login="admin",
        )

    def test_activate(self):
        """Run the activate tour for ``frequency_set``.

        IK: docs/frequency_set/05-activate.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_frequency_frequency_set_activate",
            login="admin",
        )
