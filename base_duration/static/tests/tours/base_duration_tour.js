// Copyright 2026 OpenSynergy Indonesia
// Copyright 2026 PT. Simetri Sinergi Indonesia
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

odoo.define("base_duration.base_duration_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // The Technical menu is only rendered in developer mode, so every tour
    // starts on "/web?debug=1".
    var TOUR_URL = "/web?debug=1";

    // Flow 1 of every base.duration IK: "Open the Settings > Technical >
    // Resource > Duration menu". "Resource" is a level-3 menu with children,
    // rendered by 14.0 as a non-clickable dropdown header, so it has no step.
    function openDurationList() {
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
                content: "Open the Duration menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="base_duration.menu_base_duration"]',
            },
            {
                content: "Duration list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Duration)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only; do not trigger the default click action.
                },
            },
        ];
    }

    function selectRecord(name) {
        return {
            content: "Select the record " + name,
            trigger: ".o_data_row:contains(" + name + ") .o_list_record_selector input",
            run: "click",
        };
    }

    function clickActionItem(label) {
        return [
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
            },
            {
                content: "Click " + label,
                trigger: ".o_cp_action_menus .o_menu_item a",
                run: function () {
                    // Match the exact label, not a substring of it.
                    $(".o_cp_action_menus .o_menu_item a")
                        .filter(function () {
                            return $(this).text().trim() === label;
                        })[0]
                        .click();
                },
            },
        ];
    }

    function rowIsGone(name) {
        return {
            content: "Record " + name + " no longer appears in the list",
            trigger: ".o_list_view:not(:has(.o_data_row:contains(" + name + ")))",
            run: function () {
                // Assertion only; do not trigger the default click action.
            },
        };
    }

    function generateCode() {
        return [
            {
                content: "Click Generate Code",
                trigger: ".o_statusbar_buttons button[name='action_generate_code']",
                extra_trigger: ".o_form_view",
            },
            {
                // The button stays disabled until the save, call and reload
                // cycle has finished.
                content: "Generate Code call has completed",
                trigger:
                    ".o_statusbar_buttons button[name='action_generate_code']:enabled",
                run: function () {
                    // Assertion only; do not trigger the default click action.
                },
            },
        ];
    }

    function saveRecord() {
        return [
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },
            {
                content: "Record is saved",
                trigger: ".o_form_view.o_form_readonly",
                run: function () {
                    // Assertion only; do not trigger the default click action.
                },
            },
        ];
    }

    // IK: docs/base_duration/01-create.md
    tour.register(
        "base_duration_base_duration_create",
        {test: true, url: TOUR_URL},
        [].concat(
            openDurationList(),
            [
                // Flow 2
                {
                    content: "Click Create",
                    trigger: ".o_list_button_add",
                    extra_trigger: ".o_list_view",
                },
                {
                    content: "Form is open in edit mode",
                    trigger: ".o_form_view.o_form_editable",
                    run: function () {
                        // Assertion only; do not trigger the default click action.
                    },
                },
                // Flow 3
                {
                    content: "Fill in the Name",
                    trigger: ".o_field_widget[name='name']",
                    extra_trigger: ".o_form_view.o_form_editable",
                    run: "text TOUR DUR Create",
                },
                {
                    content: "Fill in the Code",
                    trigger: ".o_field_widget[name='code']",
                    run: "text /",
                },
                {
                    content: "Fill in the Number of Days",
                    trigger: ".o_field_widget[name='number_of_days']",
                    run: "text 5",
                },
                // Flow 4 (optional offsets)
                {
                    content: "Fill in Days",
                    trigger: ".o_field_widget[name='relative_delta_days']",
                    run: "text 2",
                },
                // Flow 5 (optional counting rules)
                {
                    content: "Enable Include Weekend",
                    trigger: ".o_field_widget[name='include_weekend'] input",
                    run: "click",
                },
            ],
            // Flow 6
            generateCode(),
            // Flow 7 and Post-Condition
            saveRecord()
        )
    );

    // IK: docs/base_duration/02-edit.md
    tour.register(
        "base_duration_base_duration_edit",
        {test: true, url: TOUR_URL},
        [].concat(
            openDurationList(),
            [
                // Flow 2
                {
                    content: "Open the record",
                    trigger: ".o_data_row:contains(TOUR DUR Edit) .o_data_cell:first",
                    extra_trigger: ".o_list_view",
                },
                // Flow 3
                {
                    content: "Click the Edit button",
                    trigger: ".o_form_button_edit",
                },
                {
                    content: "Change the Name",
                    trigger: ".o_field_widget[name='name']",
                    extra_trigger: ".o_form_view.o_form_editable",
                    run: "text TOUR DUR Edit Changed",
                },
            ],
            // Flow 4 (the fixture code is "/")
            generateCode(),
            // Flow 5 and Post-Condition
            saveRecord()
        )
    );

    // IK: docs/base_duration/03-delete.md
    tour.register(
        "base_duration_base_duration_delete",
        {test: true, url: TOUR_URL},
        [].concat(
            openDurationList(),
            // Flow 2
            [selectRecord("TOUR DUR Delete")],
            // Flow 3
            clickActionItem("Delete"),
            [
                // Flow 4
                {
                    content: "Confirm deletion",
                    trigger: ".modal-footer button.btn-primary",
                    in_modal: true,
                },
                // Post-Condition
                rowIsGone("TOUR DUR Delete"),
            ]
        )
    );

    // IK: docs/base_duration/04-deactivate.md
    tour.register(
        "base_duration_base_duration_deactivate",
        {test: true, url: TOUR_URL},
        [].concat(
            openDurationList(),
            // Flow 2
            [selectRecord("TOUR DUR Deactivate")],
            // Flow 3
            clickActionItem("Archive"),
            [
                // Flow 4
                {
                    content: "Confirm the dialog",
                    trigger: ".modal-footer button.btn-primary",
                    in_modal: true,
                },
                // Post-Condition
                rowIsGone("TOUR DUR Deactivate"),
            ]
        )
    );

    // IK: docs/base_duration/05-activate.md
    tour.register(
        "base_duration_base_duration_activate",
        {test: true, url: TOUR_URL},
        [].concat(
            openDurationList(),
            [
                // Flow 2
                {
                    content: "Open the Filters menu",
                    trigger: ".o_filter_menu .o_dropdown_toggler_btn",
                    run: function () {
                        // The 14.0 Owl dropdown needs a native click.
                        this.$anchor[0].click();
                    },
                },
                {
                    content: "Enable the Archived filter",
                    trigger: ".o_filter_menu .o_menu_item a:contains(Archived)",
                    run: function () {
                        this.$anchor[0].click();
                    },
                },
                {
                    content: "The archived record is listed",
                    trigger: ".o_data_row:contains(TOUR DUR Activate)",
                    run: function () {
                        // Assertion only; do not trigger the default click action.
                    },
                },
            ],
            // Flow 3
            [selectRecord("TOUR DUR Activate")],
            // Flow 4 (no confirmation dialog)
            clickActionItem("Unarchive"),
            // Post-Condition: it left the archived-only list.
            [rowIsGone("TOUR DUR Activate")]
        )
    );
});
