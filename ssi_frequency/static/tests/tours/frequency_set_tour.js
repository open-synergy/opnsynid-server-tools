// Copyright 2026 OpenSynergy Indonesia
// Copyright 2026 PT. Simetri Sinergi Indonesia
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

odoo.define("ssi_frequency.frequency_set_tour", function (require) {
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

    // Flow 1 of every frequency_set IK: open the Settings > Technical >
    // Frequency > Frequency Rule Set menu. "Frequency" is a grouping menu with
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
                content: "Open the Frequency Rule Set menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_frequency.menu_frequency_set"]',
            },
            {
                content: "Frequency Rule Sets list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Frequency Rule Sets)",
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

    // Flow 4 of the create and edit IK: add a rule on the Frequency Rules
    // tab through the selection window.
    function addRule(rule) {
        return [
            {
                content: "Open the Frequency Rules tab",
                trigger: ".o_notebook .nav-link:contains(Frequency Rules)",
            },
            {
                content: "Click Add a line",
                trigger:
                    ".o_field_widget[name='fsm_frequency_ids'] " +
                    ".o_field_x2many_list_row_add a",
            },
            {
                content: "Click the rule in the selection window",
                trigger: ".o_data_row:contains(" + rule + ") .o_data_cell:first",
                in_modal: true,
            },
            {
                content: "The rule is added to the set",
                trigger:
                    ".o_field_widget[name='fsm_frequency_ids'] " +
                    ".o_data_row:contains(" +
                    rule +
                    ")",
                extra_trigger: "body:not(:has(.modal))",
                run: assertion,
            },
        ];
    }

    // IK: docs/frequency_set/01-create.md
    register(
        "ssi_frequency_frequency_set_create",
        [].concat(
            // Flow 2.
            clickNew(),
            // Flow 3.
            [
                {
                    content: "Fill in the Name",
                    trigger: "input.o_field_widget[name='name']",
                    run: "text TOUR SET CREATE",
                },
                {
                    content: "Fill in the Code",
                    trigger: "input.o_field_widget[name='code']",
                    run: "text /",
                },
                {
                    content: "Fill in Days Ahead to Schedule",
                    trigger: "input.o_field_widget[name='schedule_days']",
                    run: "text 45",
                },
                {
                    content: "Fill in the Early Buffer",
                    trigger: "input.o_field_widget[name='buffer_early']",
                    run: "text 1",
                },
                {
                    content: "Fill in the Late Buffer",
                    trigger: "input.o_field_widget[name='buffer_late']",
                    run: "text 2",
                },
            ],
            // Flow 4.
            addRule("TOUR SET RULE ONE"),
            // Flow 5.
            generateCode(),
            // Flow 6 and Post-Condition.
            save("TOUR SET CREATE")
        )
    );

    // IK: docs/frequency_set/02-edit.md
    register(
        "ssi_frequency_frequency_set_edit",
        [].concat(
            // Flow 2 and 3.
            openForEdit("TOUR SET EDIT"),
            [
                {
                    content: "Change Days Ahead to Schedule",
                    trigger: "input.o_field_widget[name='schedule_days']",
                    run: "text 60",
                },
            ],
            // Flow 4.
            addRule("TOUR SET RULE TWO"),
            // Flow 5 -- the code is still "/" (see the fixture).
            generateCode(),
            // Flow 6 and Post-Condition.
            save("TOUR SET EDIT")
        )
    );

    // IK: docs/frequency_set/03-delete.md
    register("ssi_frequency_frequency_set_delete", [
        selectRow("TOUR SET DELETE"),
        openActionMenu(),
        actionItem("Delete"),
        confirmDialog(),
        rowGone("TOUR SET DELETE"),
    ]);

    // IK: docs/frequency_set/04-deactivate.md
    register("ssi_frequency_frequency_set_deactivate", [
        selectRow("TOUR SET DEACTIVATE"),
        openActionMenu(),
        actionItem("Archive"),
        confirmDialog(),
        rowGone("TOUR SET DEACTIVATE"),
    ]);

    // IK: docs/frequency_set/05-activate.md
    register(
        "ssi_frequency_frequency_set_activate",
        [].concat(
            // Flow 2 -- enable the Archived filter.
            toggleArchivedFilter(),
            [
                selectRow("TOUR SET ACTIVATE"),
                openActionMenu(),
                // Unarchive has no confirmation dialog in 14.0.
                actionItem("Unarchive"),
                // Wait for the RPC before touching the filter again.
                rowGone("TOUR SET ACTIVATE"),
            ],
            // Post-Condition -- visible again without the filter.
            toggleArchivedFilter(),
            [
                {
                    content: "Record appears again in the active list",
                    trigger: ".o_data_row:contains(TOUR SET ACTIVATE)",
                    run: assertion,
                },
            ]
        )
    );
});
