# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).
# pylint: disable=locally-disabled, manifest-required-author
{
    "name": "Base Public Holiday",
    "version": "14.0.1.3.1",
    "author": "PT. Simetri Sinergi Indonesia,OpenSynergy Indonesia",
    "category": "Generic Modules/Base",
    "website": "https://simetri-sinergi.id",
    "external_dependencies": {
        "python": ["icalendar"],
    },
    "depends": [
        "resource",
        "web_tour",
    ],
    "data": [
        "security/ir.model.access.csv",
        "security/ir_model_access/base_public_holidays_import_ics_wizard.xml",
        "templates/assets.xml",
        "wizards/import_ics.xml",
        "views/base_public_holidays_views.xml",
    ],
    "installable": True,
    "license": "AGPL-3",
}
