# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).
# pylint: disable=locally-disabled, manifest-required-author
{
    "name": "Activity",
    "version": "14.0.1.0.2",
    "website": "https://simetri-sinergi.id",
    "author": "PT. Simetri Sinergi Indonesia,OpenSynergy Indonesia",
    "license": "AGPL-3",
    "installable": True,
    "application": False,
    "depends": [
        "mail",
        "web_tour",
    ],
    "data": [
        "views/mail_activity_views.xml",
        "views/assets.xml",
    ],
    "qweb": [
        "static/src/components/activity/activity.xml",
    ],
}
