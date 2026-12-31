# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

# HttpSavepointCase, not HttpCase: HttpCase has no ``cls.env`` in 14.0.
from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiResUsers(HttpSavepointCase):
    """Tour tests for the ``res.users`` access copy work instruction."""

    @classmethod
    def setUpClass(cls):
        """Create the source user and the target user of the tour."""
        super().setUpClass()
        users = cls.env["res.users"].with_context(no_reset_password=True)
        users.create(
            {"name": "TOUR Copy Access Source", "login": "tour_copy_access_source"}
        )
        users.create(
            {"name": "TOUR Copy Access Target", "login": "tour_copy_access_target"}
        )

    def test_copy_user_access(self):
        """Run the copy user access tour for users.

        IK: docs/res_users/01-copy-user-access.md
        """
        self.start_tour(
            "/web",
            "base_copy_user_access_res_users_copy_user_access",
            login="admin",
        )
