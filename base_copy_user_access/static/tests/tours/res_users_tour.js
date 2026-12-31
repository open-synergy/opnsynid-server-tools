odoo.define("base_copy_user_access.res_users_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // Run-callback for steps that only assert that an element is present.
    function assertOnly() {
        // Assertion only; do not trigger the default click action.
    }

    // Native click: Owl dropdowns and list selectors ignore the synthetic one.
    function nativeClick() {
        this.$anchor[0].click();
    }

    // IK: docs/res_users/01-copy-user-access.md
    tour.register(
        "base_copy_user_access_res_users_copy_user_access",
        {
            test: true,
            url: "/web",
        },
        [
            // -- Flow 1 - Open Settings > Users & Companies > Users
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
                content: "Users list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Users)",
                extra_trigger: ".o_list_view",
                run: assertOnly,
            },
            // -- Flow 2 - Tick the user who receives the access rights
            {
                content: "Tick the target user",
                trigger:
                    ".o_data_row:contains(TOUR Copy Access Target) .o_list_record_selector input",
                run: nativeClick,
            },
            // -- Flow 3 - Action menu, Copy User Access
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
                run: nativeClick,
            },
            {
                content: "Click Copy User Access",
                trigger: ".o_cp_action_menus .o_menu_item a:contains(Copy User Access)",
                run: nativeClick,
            },
            // -- Flow 4 - Select the source user
            {
                content: "Type the source user",
                trigger: ".o_field_widget[name='user_id'] input",
                run: "text TOUR Copy Access Source",
            },
            {
                content: "Pick the source user",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR Copy Access Source)",
                // The autocomplete list is appended to <body>, outside the modal.
                in_modal: false,
            },
            // -- Flow 5 - Click Copy
            {
                content: "Click Copy",
                trigger: ".modal-footer button[name='copy_access_right']",
            },
            // -- Post-Condition - the dialog is closed
            {
                content: "The dialog is closed",
                trigger: ".o_list_view",
                extra_trigger: "body:not(.modal-open)",
                run: assertOnly,
            },
        ]
    );
});
