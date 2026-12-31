# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

# HttpSavepointCase, not HttpCase: HttpCase has no ``cls.env`` in 14.0.
from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiResUsers(HttpSavepointCase):
    """Tour tests for the ``res.users`` copy user role instruction."""

    @classmethod
    def setUpClass(cls):
        """Create the role, the source user and the target user."""
        super().setUpClass()
        role = cls.env["res.users.role"].create(
            {
                "name": "TOUR Copy Role Manager",
                "implied_ids": [(4, cls.env.ref("base.group_user").id)],
            }
        )
        obj_user = cls.env["res.users"].with_context(no_reset_password=True)
        obj_user.create(
            {
                "name": "TOUR Copy Role Source",
                "login": "tour_copy_role_source",
                "role_line_ids": [(0, 0, {"role_id": role.id})],
            }
        )
        obj_user.create(
            {
                "name": "TOUR Copy Role Target",
                "login": "tour_copy_role_target",
            }
        )

    def test_copy_user_role(self):
        """Run the copy user role tour.

        IK: docs/res_users/01-copy-user-role.md
        """
        self.start_tour(
            "/web",
            "base_user_copy_user_role_res_users_copy_user_role",
            login="admin",
        )
