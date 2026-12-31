# Copyright 2023 OpenSynergy Indonesia
# Copyright 2023 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).
from odoo import _, api, fields, models
from odoo.exceptions import ValidationError
from odoo.tools import ormcache


class BaseCustomSystemParameter(models.Model):
    """Store free-form key and value pairs as custom system parameters.

    Every key is unique. Values are cached per user and superuser flag,
    and the cache is cleared whenever a parameter is created, written or
    removed.
    """

    _name = "base.custom_system_parameter"
    _description = "Base Custom System Parameter"
    _rec_name = "key"
    _order = "key"

    key = fields.Char(
        string="Key",
        required=True,
        index=True,
    )
    value = fields.Text(
        string="Text",
        required=True,
    )

    @api.constrains("key")
    def _check_key_unique(self):
        """Reject a parameter whose ``key`` is already used by another one.

        :raises ValidationError: when the key is not unique
        """
        for document in self.sudo():
            if not document._check_key_unique_condition():
                error_message = (
                    _(
                        """
Context: Save custom system parameter
Database ID: %s
Problem: Key must be unique
Solution: Use another key or edit the existing parameter
"""
                    )
                    % (document.id,)
                )
                raise ValidationError(error_message)

    def _check_key_unique_condition(self):
        """Tell whether no other parameter uses the same ``key``.

        Extension point: override to relax or tighten the uniqueness rule
        without touching the error message.

        :return: True when valid; never raises
        """
        self.ensure_one()
        return not self.search_count([("key", "=", self.key), ("id", "!=", self.id)])

    @api.model
    def get_param(self, key, default=False):
        """Return the value stored under ``key``.

        :param key: parameter key to look up
        :param default: value returned when the key has no value
        :return: the stored value, or ``default``
        """
        return self._get_param(key) or default

    @api.model
    @ormcache(
        "self.env.uid",
        "self.env.su",
        "key",
    )
    def _get_param(self, key):
        """Read the value of ``key`` from the database, with ORM cache.

        :param key: parameter key to look up
        :return: the stored value, or None when the key does not exist
        """
        params = self.search_read([("key", "=", key)], fields=["value"], limit=1)
        return params[0]["value"] if params else None

    @api.model
    def set_param(self, key, value):
        """Create, update or remove the parameter stored under ``key``.

        Passing ``False`` or ``None`` removes an existing parameter.

        :param key: parameter key
        :param value: new value
        :return: the previous value, or False when the key did not exist
        """
        param = self.search([("key", "=", key)])
        if param:
            old = param.value
            if value is not False and value is not None:
                if str(value) != old:
                    param.write({"value": value})
            else:
                param.unlink()
            return old
        else:
            if value is not False and value is not None:
                self.create({"key": key, "value": value})
            return False

    @api.model_create_multi
    def create(self, vals_list):
        """Create parameters after calling ``clear_caches()``.

        :param vals_list: list of value dictionaries
        :return: the created records
        """
        self.clear_caches()
        return super(BaseCustomSystemParameter, self).create(vals_list)

    def write(self, vals):
        """Update parameters after calling ``clear_caches()``.

        :param vals: values to write
        :return: True
        """
        self.clear_caches()
        return super(BaseCustomSystemParameter, self).write(vals)

    def unlink(self):
        """Delete parameters after calling ``clear_caches()``.

        :return: True
        """
        self.clear_caches()
        return super(BaseCustomSystemParameter, self).unlink()
