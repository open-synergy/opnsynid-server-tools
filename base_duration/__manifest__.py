# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).
# pylint: disable=locally-disabled, manifest-required-author
{
    "name": "Base Duration",
    "version": "14.0.1.4.0",
    "author": "OpenSynergy Indonesia, PT. Simetri Sinergi Indonesia",
    "category": "Generic Modules/Base",
    "website": "https://simetri-sinergi.id",
    "depends": [
        "base_public_holiday",
        "ssi_master_data_mixin",
        "web_tour",
    ],
    "data": [
        "security/ir.model.access.csv",
        "views/base_duration_views.xml",
        "views/assets.xml",
    ],
    "installable": True,
    "license": "AGPL-3",
}
