# Copyright 2023 OpenSynergy Indonesia
# Copyright 2023 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).
# pylint: disable=locally-disabled, manifest-required-author

{
    "name": "Base Custom System Parameter",
    "version": "14.0.1.2.0",
    "author": "PT. Simetri Sinergi Indonesia,OpenSynergy Indonesia",
    "category": "Generic Modules/Base",
    "website": "https://simetri-sinergi.id",
    "depends": ["base", "web_tour"],
    "data": [
        "templates/assets.xml",
        "security/ir.model.access.csv",
        "views/base_custom_system_parameter_views.xml",
    ],
    "installable": True,
    "application": False,
    "license": "AGPL-3",
}
