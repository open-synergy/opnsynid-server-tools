# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from lxml import etree
from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestMailActivityViews(YamlTransactionCase):
    """Cover the ``priority`` column added to the ``mail.activity`` views.

    Every method here is pure Python - trigger P4 (L-08: the arch is
    matched against a pattern, which ``assert`` of the YAML runner cannot
    express).
    """

    def _get_priority_nodes(self, view):
        """Return the ``priority`` field nodes of a view.

        :param view: the dict returned by ``fields_view_get``
        :return: list of the ``field`` nodes named ``priority``
        """
        root = etree.fromstring(view["arch"])
        return root.xpath("//field[@name='priority']")

    def test_form_popup_has_priority_widget(self):
        """Show exactly one priority star field in the popup form.

        Pure Python - trigger P4 (L-08: the arch is matched against a
        pattern, not against a value).
        """
        view = self.env["mail.activity"].fields_view_get(
            view_id=self.env.ref("mail.mail_activity_view_form_popup").id,
            view_type="form",
        )
        nodes = self._get_priority_nodes(view)
        self.assertEqual(len(nodes), 1)
        self.assertEqual(nodes[0].get("widget"), "priority")

    def test_tree_has_priority_widget(self):
        """Show exactly one priority star column in the activity list.

        Pure Python - trigger P4 (L-08: the arch is matched against a
        pattern, not against a value).
        """
        view = self.env["mail.activity"].fields_view_get(view_type="tree")
        nodes = self._get_priority_nodes(view)
        self.assertEqual(len(nodes), 1)
        self.assertEqual(nodes[0].get("widget"), "priority")
        self.assertFalse(nodes[0].get("optional"))

    def test_other_views_have_no_priority(self):
        """Leave the other ``mail.activity`` views untouched.

        Pure Python - trigger P4 (L-08: the arch is matched against a
        pattern, not against a value).
        """
        view = self.env["mail.activity"].fields_view_get(
            view_id=self.env.ref("mail.mail_activity_view_calendar").id,
            view_type="calendar",
        )
        self.assertFalse(self._get_priority_nodes(view))
