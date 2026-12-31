# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).
# pylint: disable=locally-disabled, manifest-required-author
{
    "name": "Manage Menu Access Based on Roles",
    "version": "14.0.1.1.2",
    "author": "PT. Simetri Sinergi Indonesia,OpenSynergy Indonesia",
    "category": "Generic Modules/Base",
    "website": "https://simetri-sinergi.id",
    "depends": ["base_user_role", "web_tour"],
    "data": [
        "data/ir_actions_server_data.xml",
        "views/ir_ui_menu_views.xml",
        "templates/assets_tests.xml",
    ],
    "installable": True,
    "license": "AGPL-3",
}
