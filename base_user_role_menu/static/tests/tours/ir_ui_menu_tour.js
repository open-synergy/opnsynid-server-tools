odoo.define("base_user_role_menu.ir_ui_menu_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/ir_ui_menu/01-set-menu-role-groups.md
    tour.register(
        "base_user_role_menu_ir_ui_menu_set_menu_role_groups",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
            // Flow 1: open Settings > Technical > User Interface > Menu Items.
            // "User Interface" is a grouping header, so it has no step.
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
                content: "Open the Menu Items menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="base.menu_grant_menu_access"]',
            },
            {
                content: "Menu Items list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Menu Items)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // Flow 2: click the menu item.
            {
                content: "Open the menu item",
                trigger: ".o_data_row .o_data_cell:contains(TOUR Menu Role Groups)",
            },
            // Flow 3: click Edit.
            {
                content: "Click Edit",
                trigger: ".o_form_button_edit",
                extra_trigger:
                    ".o_form_view.o_form_readonly " +
                    ".o_field_widget[name='name']:contains(TOUR Menu Role Groups)",
            },
            // Flow 4: tick the role group on the Access Rights tab.
            {
                content: "Tick the role group",
                trigger:
                    ".o_form_view.o_form_editable " +
                    ".o_field_widget[name='groups_id'] label:contains(TOUR Menu Role)",
            },
            {
                content: "The role group is ticked",
                trigger:
                    ".o_field_widget[name='groups_id'] " +
                    "input:checked + label:contains(TOUR Menu Role)",
                run: function () {
                    // Assertion only.
                },
            },
            // Flow 5: click Save.
            {
                content: "Click Save",
                trigger: ".o_form_button_save",
            },
            // Post-Condition: the menu item keeps the ticked role group.
            {
                content: "The saved menu item shows the role group as ticked",
                trigger:
                    ".o_form_view.o_form_readonly " +
                    ".o_field_widget[name='groups_id'] " +
                    "input:checked + label:contains(TOUR Menu Role)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
