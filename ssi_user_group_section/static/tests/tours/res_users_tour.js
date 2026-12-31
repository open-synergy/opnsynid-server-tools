odoo.define("ssi_user_group_section.res_users_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/res_users/01-assign-other-groups.md
    tour.register(
        "ssi_user_group_section_res_users_assign_other_groups",
        {
            test: true,
            url: "/web",
        },
        [
            // Flow 1 — Open the Users menu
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

            // Flow 2 — Find and open the user
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(000 TOUR User) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Record is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 3 — Click the Edit button
            {
                content: "Click the Edit button",
                trigger: ".o_form_button_edit",
            },
            {
                content: "Form is now editable",
                trigger: ".o_form_view.o_form_editable",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 4 — Add a group on the Other Groups tab
            {
                content: "Open the Other Groups tab",
                trigger: ".o_notebook .nav-link:contains(Other Groups)",
            },
            {
                content: "Click Add a line",
                trigger:
                    ".tab-pane.active .o_field_widget[name='groups_id'] .o_field_x2many_list_row_add a",
            },
            {
                content: "Tick the group",
                trigger:
                    ".o_data_row:contains(000 TOUR Other Group) .o_list_record_selector input",
            },
            {
                content: "Click Select",
                trigger: ".modal-footer button.o_select_button:enabled",
            },
            {
                content: "The group is listed on the tab",
                trigger: ".tab-pane.active .o_data_row:contains(000 TOUR Other Group)",
                extra_trigger: "body:not(:has(.modal:visible))",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 5 — Click Save
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },

            // Post-Condition — the group is assigned to the user
            {
                content: "Record is saved",
                trigger: ".o_form_view.o_form_readonly",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "The group is listed on the Other Groups tab",
                trigger: ".tab-pane.active .o_data_row:contains(000 TOUR Other Group)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
