odoo.define("base_copy_user_operating_unit.res_users_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // Run-callback for steps that only assert that an element is present.
    function assertOnly() {
        // Assertion only; do not trigger the default click action.
    }

    // IK: docs/res_users/01-copy-user-operating-unit.md
    tour.register(
        "base_copy_user_operating_unit_res_users_copy_operating_unit",
        {
            test: true,
            url: "/web",
        },
        [
            // Flow 1 - Open the Settings > Users & Companies > Users menu
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Settings app",
                trigger: '.o_app[data-menu-xmlid="base.menu_administration"]',
            },
            {
                content: "Open the Users & Companies menu",
                trigger: '.o_menu_sections [data-menu-xmlid="base.menu_users"]',
            },
            {
                content: "Open the Users menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="base.menu_action_res_users"]',
            },
            {
                content: "The Users list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Users)",
                extra_trigger: ".o_list_view",
                run: assertOnly,
            },
            // Flow 2 - Open the target user
            {
                content: "Open the target user",
                trigger: ".o_list_view .o_data_row:contains('TOUR OU Target')",
                extra_trigger: ".o_list_view",
            },
            // Flow 3 - Click Action > Copy User Operating Unit
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
                extra_trigger: ".o_form_view",
            },
            {
                content: "Click Copy User Operating Unit",
                trigger:
                    ".o_cp_action_menus .o_menu_item a:contains(Copy User Operating Unit)",
            },
            // Flow 4 - Select the source user
            {
                content: "Type the source user",
                trigger: ".o_field_many2one[name='user_id'] input",
                run: "text TOUR OU Source",
            },
            {
                content: "Pick the source user",
                trigger: ".ui-autocomplete .ui-menu-item a:contains(TOUR OU Source)",
                // The autocomplete list is appended to <body>, outside the modal.
                in_modal: false,
            },
            // Flow 5 - Choose what to copy
            {
                content: "Copy Allowed Operating Units is checked",
                trigger: ".o_field_widget[name='copy_allowed_ou'] input:checked",
                run: assertOnly,
            },
            {
                content: "Select the Merge mode",
                trigger: "select.o_field_widget[name='allowed_ou_mode']",
                run: "text Merge",
            },
            {
                content: "Copy Default Operating Unit is checked",
                trigger: ".o_field_widget[name='copy_default_ou'] input:checked",
                run: assertOnly,
            },
            // Flow 6 - Click Copy
            {
                content: "Click Copy",
                trigger: ".modal-footer button[name='action_copy_operating_unit']",
            },
            // Post-Condition - the dialog is closed
            {
                content: "The dialog is closed",
                trigger: ".o_form_view",
                extra_trigger: "body:not(.modal-open)",
                run: assertOnly,
            },
        ]
    );
});
