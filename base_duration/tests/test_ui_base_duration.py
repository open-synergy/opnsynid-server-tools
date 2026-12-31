# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiBaseDuration(HttpSavepointCase):
    """Run the UI tours derived from the ``base.duration`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the records and the sequence template used by the tours."""
        super().setUpClass()
        # Pre-Condition of 02-edit, 03-delete, 04-deactivate, 05-activate.
        cls._create_duration("TOUR DUR Edit")
        cls._create_duration("TOUR DUR Delete")
        cls._create_duration("TOUR DUR Deactivate")
        cls._create_duration("TOUR DUR Activate", active=False)

        # Pre-Condition of 01-create and 02-edit: Generate Code raises an
        # error without an active sequence template for the model.
        sequence = cls.env["ir.sequence"].create(
            {
                "name": "TOUR Duration Code Sequence",
                "code": "base_duration.tour.base_duration",
                "prefix": "TOURSEQDUR",
                "padding": 4,
            }
        )
        cls.env["sequence.template"].create(
            {
                "name": "TOUR Duration Sequence Template",
                "model_id": cls.env["ir.model"]._get_id("base.duration"),
                "sequence_field_id": cls.env["ir.model.fields"]
                ._get("base.duration", "code")
                .id,
                "date_field_id": cls.env["ir.model.fields"]
                ._get("base.duration", "create_date")
                .id,
                "sequence_selection_method": "use_sequence",
                "sequence_id": sequence.id,
            }
        )

    @classmethod
    def _create_duration(cls, name, active=True):
        """Create a ``base.duration`` fixture record.

        :param str name: unique name used by the tour to find the record.
        :param bool active: whether the record starts active.
        :return: the new record.
        :rtype: base.duration
        """
        return cls.env["base.duration"].create(
            {"name": name, "code": "/", "active": active}
        )

    def _run_tour(self, name):
        """Run a tour as the administrator in developer mode.

        :param str name: registered tour name.
        """
        self.start_tour("/web?debug=1", name, login="admin")

    def test_create(self):
        """Create a duration.

        IK: docs/base_duration/01-create.md
        """
        self._run_tour("base_duration_base_duration_create")

    def test_edit(self):
        """Edit a duration.

        IK: docs/base_duration/02-edit.md
        """
        self._run_tour("base_duration_base_duration_edit")

    def test_delete(self):
        """Delete a duration.

        IK: docs/base_duration/03-delete.md
        """
        self._run_tour("base_duration_base_duration_delete")

    def test_deactivate(self):
        """Archive a duration.

        IK: docs/base_duration/04-deactivate.md
        """
        self._run_tour("base_duration_base_duration_deactivate")

    def test_activate(self):
        """Unarchive a duration.

        IK: docs/base_duration/05-activate.md
        """
        self._run_tour("base_duration_base_duration_activate")
