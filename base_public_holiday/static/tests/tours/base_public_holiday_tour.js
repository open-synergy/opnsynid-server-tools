// Copyright 2026 OpenSynergy Indonesia
// Copyright 2026 PT. Simetri Sinergi Indonesia
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

odoo.define("base_public_holiday.base_public_holiday_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // The Technical menu carries groups="base.group_no_one", so every tour runs
    // with developer mode ("?debug=1").
    var OPTIONS = {test: true, url: "/web?debug=1"};

    // Flow 1: Settings > Technical > Resource > Public Holidays. "Resource" is a
    // grouping header without a data-menu-xmlid, so it has no step of its own.
    function openMenuSteps() {
        return [
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Settings app",
                trigger: '.o_app[data-menu-xmlid="base.menu_administration"]',
            },
            {
                content: "Open the Technical menu",
                trigger: '.o_menu_sections [data-menu-xmlid="base.menu_custom"]',
            },
            {
                content: "Open the Public Holidays menu",
                trigger:
                    ".o_menu_sections " +
                    '[data-menu-xmlid="base_public_holiday.menu_public_holidays_view"]',
            },
            {
                content: "Public Holidays list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Public Holidays)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
        ];
    }

    function openRecordSteps(countryName) {
        return [
            {
                content: "Open the public holiday calendar",
                trigger: ".o_data_row:contains(" + countryName + ") .o_data_cell:first",
            },
            {
                content: "The calendar form is displayed",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
        ];
    }

    // IK: docs/base_public_holiday/01-create.md
    tour.register(
        "base_public_holiday_base_public_holiday_create",
        OPTIONS,
        openMenuSteps().concat([
            // Flow 2
            {
                content: "Click Create",
                trigger: ".o_list_button_add",
                extra_trigger: ".o_list_view",
            },
            // Flow 3
            {
                content: "Fill in Calendar Year",
                trigger: ".o_field_widget[name='year']",
                extra_trigger: ".o_form_view.o_form_editable",
                run: "text 2091",
            },
            {
                content: "Select the Country",
                trigger: ".o_field_many2one[name='country_id'] input",
                run: "text Tourland Create",
            },
            {
                content: "Pick the country from the dropdown",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(Tourland Create)",
                in_modal: false,
            },
            // Flow 4
            {
                content: "Open the Public Holidays tab",
                trigger: ".o_notebook .nav-link:contains(Public Holidays)",
            },
            {
                content: "Add a line",
                trigger: ".o_field_x2many_list_row_add a",
            },
            {
                content: "Fill in Date",
                trigger: ".o_selected_row .o_field_widget[name='date'] input",
                run: "text 01/01/2091",
            },
            {
                content: "Fill in Name",
                trigger: ".o_selected_row .o_field_widget[name='name']",
                run: "text Tour New Year",
            },
            // Flow 5
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },
            // Post-Condition
            {
                content: "The calendar is saved with its holiday line",
                trigger:
                    ".o_form_view.o_form_readonly .o_data_row:contains(Tour New Year)",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );

    // IK: docs/base_public_holiday/02-edit.md
    tour.register(
        "base_public_holiday_base_public_holiday_edit",
        OPTIONS,
        openMenuSteps()
            // Flow 2
            .concat(openRecordSteps("Tourland Edit"))
            .concat([
                // Flow 3
                {
                    content: "Click Edit",
                    trigger: ".o_form_button_edit",
                },
                // Flow 4
                {
                    content: "Open the Public Holidays tab",
                    trigger: ".o_notebook .nav-link:contains(Public Holidays)",
                    extra_trigger: ".o_form_view.o_form_editable",
                },
                {
                    content: "Click the holiday line to change",
                    // Column 1 is Name (date, name, state_ids, variable).
                    trigger:
                        ".o_data_row:contains(Tour Original Holiday) .o_data_cell:eq(1)",
                },
                {
                    content: "Change the Name",
                    trigger: ".o_selected_row .o_field_widget[name='name']",
                    run: "text Tour Changed Holiday",
                },
                // Flow 5
                {
                    content: "Save the record",
                    trigger: ".o_form_button_save",
                },
                // Post-Condition
                {
                    content: "The holiday line shows the new name",
                    trigger:
                        ".o_form_view.o_form_readonly " +
                        ".o_data_row:contains(Tour Changed Holiday)",
                    run: function () {
                        // Assertion only.
                    },
                },
            ])
    );

    // IK: docs/base_public_holiday/03-delete.md
    tour.register(
        "base_public_holiday_base_public_holiday_delete",
        OPTIONS,
        openMenuSteps()
            // Flow 2
            .concat(openRecordSteps("Tourland Delete"))
            .concat([
                // Flow 3
                {
                    content: "Open the Action menu",
                    trigger: ".o_cp_action_menus button:contains(Action)",
                },
                {
                    content: "Click Delete",
                    trigger: ".o_cp_action_menus .o_menu_item a",
                    run: function () {
                        var $delete = $(".o_cp_action_menus .o_menu_item a").filter(
                            function () {
                                return $(this).text().trim() === "Delete";
                            }
                        );
                        $delete[0].click();
                    },
                },
                // Flow 4
                {
                    content: "Confirm the deletion",
                    trigger: ".modal-footer button.btn-primary",
                },
                // Post-Condition: the form moves to the next record, so go back
                // to the list before asserting that the row is gone.
                {
                    content: "Return to the list",
                    trigger:
                        ".breadcrumb-item.o_back_button a:contains(Public Holidays)",
                },
                {
                    content: "The deleted calendar is no longer listed",
                    trigger:
                        ".o_list_view:not(:has(.o_data_row:contains(Tourland Delete)))",
                    run: function () {
                        // Assertion only.
                    },
                },
            ])
    );

    // IK: docs/base_public_holiday/04-import-ics.md
    // Deliberate limit: a tour cannot attach a file to the upload input, so
    // Flow 4 (select the file) and Flow 5 (click Import) are not executed. The
    // tour proves the wizard opens with its file field and then cancels it.
    tour.register(
        "base_public_holiday_base_public_holiday_import_ics",
        OPTIONS,
        openMenuSteps()
            // Flow 2
            .concat(openRecordSteps("Tourland Import"))
            .concat([
                // Flow 3
                {
                    content: "Open the Public Holidays tab",
                    trigger: ".o_notebook .nav-link:contains(Public Holidays)",
                },
                {
                    content: "Click Import from ics",
                    trigger: ".o_form_view button:contains(Import from ics)",
                },
                {
                    content: "The wizard shows the file field",
                    trigger: ".o_field_widget[name='ics_file']",
                    run: function () {
                        // Assertion only.
                    },
                },
                {
                    content: "Cancel the wizard",
                    trigger: ".modal-footer button:contains(Cancel)",
                },
                {
                    content: "The wizard is closed",
                    trigger: "body:not(:has(.modal))",
                    run: function () {
                        // Assertion only.
                    },
                },
            ])
    );
});
