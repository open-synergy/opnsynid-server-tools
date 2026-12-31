/* Copyright 2026 OpenSynergy Indonesia
   Copyright 2026 PT. Simetri Sinergi Indonesia
   License AGPL-3.0 or later (https://www.gnu.org/licenses/agpl). */

odoo.define("base_user_copy_user_role.res_users_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/res_users/01-copy-user-role.md
    tour.register(
        "base_user_copy_user_role_res_users_copy_user_role",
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
                content: "Users list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Users)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 2 - Open the target user
            {
                content: "Open the target user",
                trigger:
                    ".o_data_row:contains(TOUR Copy Role Target) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "The target user form is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(TOUR Copy Role Target)",
                extra_trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 3 - Click Action > Copy User Role
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
                extra_trigger: ".o_form_view",
            },
            {
                content: "Click Copy User Role",
                trigger: ".o_cp_action_menus .o_menu_item a:contains(Copy User Role)",
            },

            // Flow 4 - Select the source user
            {
                content: "Type the source user",
                trigger: ".o_field_widget[name='user_id'] input",
                run: "text TOUR Copy Role Source",
            },
            {
                content: "Pick the source user",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR Copy Role Source)",
                // The autocomplete list is appended to <body>, outside the modal.
                in_modal: false,
            },

            // Flow 5 - Click Copy
            {
                content: "Click Copy",
                trigger: ".modal-footer button[name='copy_role']",
            },

            // Post-Condition - the Roles tab lists the source user's role
            {
                content: "Open the Roles tab",
                trigger: ".o_notebook .nav-link:contains(Roles)",
                extra_trigger: "body:not(:has(.modal))",
            },
            {
                content: "The copied role is listed",
                trigger:
                    ".tab-pane.active .o_data_row:contains(TOUR Copy Role Manager)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
