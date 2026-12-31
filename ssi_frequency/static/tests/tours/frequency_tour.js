// Copyright 2026 OpenSynergy Indonesia
// Copyright 2026 PT. Simetri Sinergi Indonesia
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

odoo.define("ssi_frequency.frequency_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    function assertion() {
        // Assertion only; do not trigger the default click action.
    }

    // Click the Action menu item whose label is exactly ``label``.
    function actionItem(label) {
        return {
            content: "Click " + label,
            trigger: ".o_cp_action_menus .o_menu_item a",
            run: function () {
                var $item = $(".o_cp_action_menus .o_menu_item a").filter(function () {
                    return $(this).text().trim() === label;
                });
                $item[0].click();
            },
        };
    }

    // Flow 1 of every frequency IK: open the Settings > Technical >
    // Frequency > Frequencies menu. "Frequency" is a grouping menu with
    // children, so Odoo 14.0 renders it as a non-clickable header inside
    // the Technical dropdown: there is no separate step for it.
    function openList() {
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
                content: "Open the Frequencies menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_frequency.menu_frequency"]',
            },
            {
                content: "Frequency Rules list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Frequency Rules)",
                extra_trigger: ".o_list_view",
                run: assertion,
            },
        ];
    }

    function register(name, steps) {
        tour.register(
            name,
            {test: true, url: "/web?debug=1"},
            [].concat(openList(), steps)
        );
    }

    // Open the record and switch the form to edit mode.
    function openForEdit(name) {
        return [
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(" + name + ") .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Click Edit",
                trigger: ".o_form_button_edit",
                extra_trigger: ".o_form_view.o_form_readonly",
            },
            {
                content: "Form is now editable",
                trigger: ".o_form_view.o_form_editable",
                run: assertion,
            },
        ];
    }

    // Click New and wait for the editable form.
    function clickNew() {
        return [
            {
                content: "Click New",
                trigger: ".o_list_button_add",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Form is open in edit mode",
                trigger: ".o_form_view.o_form_editable",
                run: assertion,
            },
        ];
    }

    function generateCode() {
        return [
            {
                content: "Click Generate Code",
                trigger: ".o_statusbar_buttons button[name='action_generate_code']",
                extra_trigger: ".o_form_view",
            },
            {
                content: "Generate Code call has completed",
                trigger:
                    ".o_statusbar_buttons button[name='action_generate_code']:enabled",
                extra_trigger: ".o_form_view",
                run: assertion,
            },
        ];
    }

    function save(name) {
        return [
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },
            {
                content: "The record is saved and displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(" + name + ")",
                extra_trigger: ".o_form_view.o_form_readonly",
                run: assertion,
            },
        ];
    }

    function selectRow(name) {
        return {
            content: "Select the record",
            trigger: ".o_data_row:contains(" + name + ") .o_list_record_selector input",
            run: "click",
        };
    }

    function openActionMenu() {
        return {
            content: "Open the Action menu",
            trigger: ".o_cp_action_menus button:contains(Action)",
        };
    }

    function confirmDialog() {
        return {
            content: "Click OK to confirm",
            trigger: ".modal-footer button.btn-primary",
            in_modal: true,
        };
    }

    function rowGone(name) {
        return {
            content: "Record no longer appears in the list",
            trigger: ".o_list_view:not(:has(.o_data_row:contains(" + name + ")))",
            extra_trigger: "body:not(:has(.modal))",
            run: assertion,
        };
    }

    function toggleArchivedFilter() {
        return [
            {
                content: "Open the Filters menu",
                trigger: ".o_filter_menu .o_dropdown_toggler_btn",
                run: function () {
                    this.$anchor[0].click();
                },
            },
            {
                content: "Toggle the Archived filter",
                trigger: ".o_filter_menu .o_menu_item a:contains(Archived)",
                run: function () {
                    this.$anchor[0].click();
                },
            },
        ];
    }

    // IK: docs/frequency/01-create.md
    register(
        "ssi_frequency_frequency_create",
        [].concat(
            // Flow 2.
            clickNew(),
            // Flow 3 -- required fields.
            [
                {
                    content: "Fill in the Name",
                    trigger: "input.o_field_widget[name='name']",
                    run: "text TOUR FREQ CREATE",
                },
                {
                    content: "Fill in the Code",
                    trigger: "input.o_field_widget[name='code']",
                    run: "text /",
                },
                {
                    content: "Fill in Repeat Every",
                    trigger: "input.o_field_widget[name='interval']",
                    run: "text 2",
                },
                {
                    content: "Select the Interval Type",
                    trigger: "select.o_field_widget[name='interval_type']",
                    run: "text Weekly",
                },
                // Flow 4 -- narrow the rule.
                {
                    content: "Tick Use Days of Week",
                    trigger: ".o_field_widget[name='use_byweekday'] input",
                },
                {
                    content: "Select Monday",
                    trigger: ".o_field_widget[name='mo'] input",
                },
            ],
            // Flow 5.
            generateCode(),
            // Flow 6 and Post-Condition.
            save("TOUR FREQ CREATE")
        )
    );

    // IK: docs/frequency/02-edit.md
    register(
        "ssi_frequency_frequency_edit",
        [].concat(
            // Flow 2 and 3.
            openForEdit("TOUR FREQ EDIT"),
            [
                {
                    content: "Change the Name",
                    trigger: "input.o_field_widget[name='name']",
                    run: "text TOUR FREQ CHANGED",
                },
                {
                    content: "Change Repeat Every",
                    trigger: "input.o_field_widget[name='interval']",
                    run: "text 3",
                },
                // Flow 4.
                {
                    content: "Tick Use Months",
                    trigger: ".o_field_widget[name='use_bymonth'] input",
                },
                {
                    content: "Select January",
                    trigger: ".o_field_widget[name='jan'] input",
                },
            ],
            // Flow 5 -- the code is still "/" (see the fixture).
            generateCode(),
            // Flow 6 and Post-Condition.
            save("TOUR FREQ CHANGED")
        )
    );

    // IK: docs/frequency/03-delete.md
    register("ssi_frequency_frequency_delete", [
        selectRow("TOUR FREQ DELETE"),
        openActionMenu(),
        actionItem("Delete"),
        confirmDialog(),
        rowGone("TOUR FREQ DELETE"),
    ]);

    // IK: docs/frequency/04-deactivate.md
    register("ssi_frequency_frequency_deactivate", [
        selectRow("TOUR FREQ DEACTIVATE"),
        openActionMenu(),
        actionItem("Archive"),
        confirmDialog(),
        rowGone("TOUR FREQ DEACTIVATE"),
    ]);

    // IK: docs/frequency/05-activate.md
    register(
        "ssi_frequency_frequency_activate",
        [].concat(
            // Flow 2 -- enable the Archived filter.
            toggleArchivedFilter(),
            [
                selectRow("TOUR FREQ ACTIVATE"),
                openActionMenu(),
                // Unarchive has no confirmation dialog in 14.0.
                actionItem("Unarchive"),
                // Wait for the RPC before touching the filter again.
                rowGone("TOUR FREQ ACTIVATE"),
            ],
            // Post-Condition -- visible again without the filter.
            toggleArchivedFilter(),
            [
                {
                    content: "Record appears again in the active list",
                    trigger: ".o_data_row:contains(TOUR FREQ ACTIVATE)",
                    run: assertion,
                },
            ]
        )
    );
});
