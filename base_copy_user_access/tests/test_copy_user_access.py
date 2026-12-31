# Copyright 2016 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

from lxml import etree
from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestCopyUserAccess(YamlTransactionCase):
    """Scenario tests for ``base.copy_user_access``."""

    def test_copy_user_access(self):
        """Run the scenario copying the groups of one user to another."""
        self.run_yaml_scenario("test_data_copy_user_access.yaml")

    def test_fields_view_get_excludes_selected_users(self):
        """Assert the ``user_id`` domain excludes the selected users.

        Pure Python - trigger P1 (L-01: the ``call`` action discards the
        return value, so YAML cannot assert the returned view arch).
        """
        user = (
            self.env["res.users"]
            .with_context(no_reset_password=True)
            .create({"name": "Copy Access View", "login": "copy_access_view"})
        )
        wizard = self.env["base.copy_user_access"].with_context(active_ids=user.ids)

        view = wizard.fields_view_get()

        nodes = etree.XML(view["arch"]).xpath("//field[@name='user_id']")
        self.assertEqual(
            [node.get("domain") for node in nodes],
            ["[('id', 'not in', " + str(user.ids) + ")]"],
        )
