odoo.define("ssi_user_group_section.ir_module_category_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/ir_module_category/01-assign-section.md
    tour.register(
        "ssi_user_group_section_ir_module_category_assign_section",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
            // Flow 1 — Open the Application Categories menu (developer mode)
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
                content: "Open the Application Categories menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_user_group_section.menu_module_category"]',
            },
            {
                content: "Application Categories list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Application Categories)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 2 — Find and open the category
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(000 TOUR Category) .o_data_cell:first",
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

            // Flow 4 — Select the User Group Section
            {
                content: "Type the section name",
                trigger: ".o_field_widget[name='section_id'] input",
                extra_trigger: ".o_form_view.o_form_editable",
                run: "text TOUR Section Assign",
            },
            {
                content: "Pick the section",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(TOUR Section Assign)",
            },

            // Flow 5 — Click Save
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },

            // Post-Condition — the category is under the section
            {
                content: "The section is stored on the category",
                trigger:
                    ".o_form_view.o_form_readonly .o_field_widget[name='section_id']:contains(TOUR Section Assign)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
