# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestMailActivityPriority(YamlTransactionCase):
    """Cover the ``priority`` field of ``mail.activity``."""

    def test_priority_default_and_write(self):
        """Run the priority scenarios of ``mail.activity``."""
        self.run_yaml_scenario("test_data_mail_activity_priority.yaml")
