# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

import datetime
from datetime import date

from odoo import _, api, fields, models
from odoo.exceptions import UserError


class BasePublicHoliday(models.Model):
    """Public holiday calendar of one year, optionally for one country.

    Holds the holiday lines and answers whether a given date is a public
    holiday, taking the country and state of an employee into account.
    """

    _name = "base.public.holiday"
    _description = "Public Holidays"
    _rec_name = "year"
    _order = "year"

    display_name = fields.Char(
        string="Name",
        compute="_compute_display_name",
        readonly=True,
        store=True,
        compute_sudo=True,
    )
    year = fields.Integer(
        string="Calendar Year",
        required=True,
        default=date.today().year,
    )
    line_ids = fields.One2many(
        string="Holiday Dates",
        comodel_name="base.public.holiday.line",
        inverse_name="year_id",
    )
    country_id = fields.Many2one(
        string="Country",
        comodel_name="res.country",
    )

    @api.constrains(
        "year",
        "country_id",
    )
    def _check_year(self):
        """Forbid two calendars for the same year and country.

        :raises UserError: if another record has the same year and country
        :return: ``True`` when the record is unique
        """
        self.ensure_one()
        if self.country_id:
            domain = [
                ("year", "=", self.year),
                ("country_id", "=", self.country_id.id),
                ("id", "!=", self.id),
            ]
        else:
            domain = [
                ("year", "=", self.year),
                ("country_id", "=", False),
                ("id", "!=", self.id),
            ]
        if self.search_count(domain):
            msg_err = _(
                "You can't create duplicate public holiday " "per year and/or country"
            )
            raise UserError(msg_err)
        return True

    @api.depends(
        "year",
        "country_id",
    )
    def _compute_display_name(self):
        """Build the name from the year and, when set, the country name."""
        self.ensure_one()
        if self.country_id:
            self.display_name = "%s (%s)" % (self.year, self.country_id.name)
        else:
            self.display_name = self.year

    def name_get(self):
        """Use ``display_name`` instead of the ``year`` record name.

        :return: list of ``(id, name)`` tuples
        """
        result = []
        for rec in self:
            result.append((rec.id, rec.display_name))
        return result

    def _get_domain_states_filter(self, pholidays, start_dt, end_dt, employee_id=None):
        """Build the holiday line domain for a period and an employee.

        Lines without states always match; lines restricted to states
        match only the state of the employee address.

        :param pholidays: ``base.public.holiday`` recordset to search in
        :param start_dt: first date of the period
        :param end_dt: last date of the period
        :param employee_id: optional ``hr.employee`` id
        :return: search domain for ``base.public.holiday.line``
        """
        employee = False
        if employee_id:
            employee = self.env["hr.employee"].browse(employee_id)
        states_filter = [("year_id", "in", pholidays.ids)]
        if employee and employee.address_id and employee.address_id.state_id:
            states_filter += [
                "|",
                ("state_ids", "=", False),
                ("state_ids", "=", employee.address_id.state_id.id),
            ]
        else:
            states_filter.append(("state_ids", "=", False))
        states_filter.append(("date", ">=", start_dt))
        states_filter.append(("date", "<=", end_dt))
        return states_filter

    @api.model
    @api.returns("base.public.holiday.line")
    def get_holidays_list(
        self, year=None, start_dt=None, end_dt=None, employee_id=None
    ):
        """Return the holiday lines of a year or of a date range.

        :param year: calendar year, used when no date range is given
        :param start_dt: first date of the range
        :param end_dt: last date of the range
        :param employee_id: optional ``hr.employee`` id used to filter by
            the country and state of the employee address
        :return: ``base.public.holiday.line`` recordset, possibly empty
        """
        if not start_dt and not end_dt:
            start_dt = datetime.date(year, 1, 1)
            end_dt = datetime.date(year, 12, 31)

        years = list(range(start_dt.year, end_dt.year + 1))
        holidays_filter = [("year", "in", years)]
        employee = False
        if employee_id:
            employee = self.env["hr.employee"].browse(employee_id)
            if employee.address_id and employee.address_id.country_id:
                holidays_filter.append("|")
                holidays_filter.append(("country_id", "=", False))
                holidays_filter.append(
                    ("country_id", "=", employee.address_id.country_id.id)
                )
            else:
                holidays_filter.append(("country_id", "=", False))
        pholidays = self.search(holidays_filter)
        if not pholidays:
            return self.env["base.public.holiday.line"]

        states_filter = self._get_domain_states_filter(
            pholidays, start_dt, end_dt, employee_id
        )
        hhplo = self.env["base.public.holiday.line"]
        holidays_lines = hhplo.search(states_filter)
        return holidays_lines

    @api.model
    def is_public_holiday(self, selected_date, employee_id=None):
        """Tell whether a date is a public holiday.

        :param selected_date: date to look up
        :param employee_id: optional ``hr.employee`` id used to filter by
            the country and state of the employee address
        :return: ``True`` if the date is a holiday, otherwise ``False``
        """
        holidays_lines = self.get_holidays_list(
            year=selected_date.year, employee_id=employee_id
        )
        if holidays_lines:
            hol_date = holidays_lines.filtered(
                lambda r: r.date == fields.Date.from_string(selected_date)
            )
            if hol_date.ids:
                return True
        return False
