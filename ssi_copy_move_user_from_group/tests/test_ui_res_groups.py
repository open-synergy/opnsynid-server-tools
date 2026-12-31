# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiResGroups(HttpSavepointCase):
    """Tour tests for the ``res.groups`` work instructions."""

    @classmethod
    def setUpClass(cls):
        """Create the source and destination groups with one member each."""
        super().setUpClass()
        for label in ("Copy", "Move"):
            source = cls.env["res.groups"].create(
                {"name": "AAA Tour %s Source" % label}
            )
            cls.env["res.groups"].create({"name": "AAA Tour %s Destination" % label})
            cls.env["res.users"].create(
                {
                    "name": "Tour %s Member" % label,
                    "login": "tour_%s_member@example.com" % label.lower(),
                    "groups_id": [(4, source.id)],
                }
            )

    def test_copy_users(self):
        """Run the copy users tour.

        IK: docs/res_groups/01-copy-users.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_copy_move_user_from_group_res_groups_copy_users",
            login="admin",
        )

    def test_move_users(self):
        """Run the move users tour.

        IK: docs/res_groups/02-move-users.md
        """
        self.start_tour(
            "/web?debug=1",
            "ssi_copy_move_user_from_group_res_groups_move_users",
            login="admin",
        )
