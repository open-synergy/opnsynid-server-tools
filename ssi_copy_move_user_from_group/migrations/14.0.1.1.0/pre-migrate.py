# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl).

from openupgradelib import openupgrade


@openupgrade.migrate()
def migrate(env, version):
    """Rename the wizard access record XML ID before data is loaded.

    :param env: Odoo environment
    :param version: previously installed module version
    """
    openupgrade.rename_xmlids(
        env.cr,
        [
            (
                "ssi_copy_move_user_from_group.access_ssi_copy_move_user_from_group",
                "ssi_copy_move_user_from_group."
                "ssi_copy_move_user_from_group_user_access",
            )
        ],
    )
