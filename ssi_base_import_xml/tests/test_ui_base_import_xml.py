# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

# HttpSavepointCase - NOT HttpCase, per the Odoo 14.0 tour baseline.
from odoo.tests import HttpSavepointCase, tagged

# The app that carries the Contacts menu is not a dependency of the module;
# the tour opens the same contact list through its action.
START_URL = "/web#action=base.action_partner_form&view_type=list"


@tagged("post_install", "-at_install")
class TestUiBaseImportXml(HttpSavepointCase):
    """Tour tests for the ``base_import_xml`` work instructions."""

    def test_import_xml(self):
        """Run the XML import tour for ``base_import_xml``.

        IK: docs/base_import_xml/01-import-xml.md

        Deliberate limit: the tour only opens the import dialog and discards
        it. Uploading the file and clicking Import are outside the reach of a
        tour for a file upload wizard; ``action_import`` is covered by
        ``test_ssi_base_import_xml``.
        """
        self.start_tour(
            START_URL,
            "ssi_base_import_xml_base_import_xml_import_xml",
            login="admin",
        )
