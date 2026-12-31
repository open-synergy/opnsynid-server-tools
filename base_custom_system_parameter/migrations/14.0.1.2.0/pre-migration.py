# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from openupgradelib import openupgrade


@openupgrade.migrate()
def migrate(env, version):
    """Drop the SQL constraint ``key_uniq`` of custom system parameters.

    Key uniqueness is now guarded by ``@api.constrains``.

    :param env: Odoo environment provided by openupgradelib
    :param version: installed version of the module before the upgrade
    """
    openupgrade.delete_sql_constraint_safely(
        env,
        "base_custom_system_parameter",
        "base_custom_system_parameter",
        "key_uniq",
    )
