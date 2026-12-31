# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiUserGroupSection(HttpSavepointCase):
    """Tour tests for the ``user_group_section`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the sections that the tours edit, delete and toggle."""
        super().setUpClass()
        Section = cls.env["user_group_section"]
        for suffix in ("Edit", "Delete", "Deactivate"):
            Section.create({"name": "TOUR Section %s" % suffix, "code": "/"})
        Section.create({"name": "TOUR Section Activate", "code": "/", "active": False})

    def test_create(self):
        """Run the create tour.

        IK: docs/user_group_section/01-create.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_user_group_section_user_group_section_create",
            login="admin",
        )

    def test_edit(self):
        """Run the edit tour.

        IK: docs/user_group_section/02-edit.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_user_group_section_user_group_section_edit",
            login="admin",
        )

    def test_delete(self):
        """Run the delete tour.

        IK: docs/user_group_section/03-delete.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_user_group_section_user_group_section_delete",
            login="admin",
        )

    def test_deactivate(self):
        """Run the deactivate tour.

        IK: docs/user_group_section/04-deactivate.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_user_group_section_user_group_section_deactivate",
            login="admin",
        )

    def test_activate(self):
        """Run the activate tour.

        IK: docs/user_group_section/05-activate.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_user_group_section_user_group_section_activate",
            login="admin",
        )
