# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestSsiCopyMoveUserFromGroup(YamlTransactionCase):
    """Cover the copy/move user from group wizard."""

    def test_ssi_copy_move_user_from_group(self):
        """Run the copy, move, and rejection scenarios of the wizard."""
        self.run_yaml_scenario("test_data_ssi_copy_move_user_from_group.yaml")
