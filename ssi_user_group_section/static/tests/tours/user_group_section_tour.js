odoo.define("ssi_user_group_section.user_group_section_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/user_group_section/01-create.md
    tour.register(
        "ssi_user_group_section_user_group_section_create",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
            // Flow 1 — Open the User Group Sections menu (developer mode)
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
                content: "Open the User Group Sections menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_user_group_section.user_group_section_menu"]',
            },
            {
                content: "User Group Sections list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(User Group Sections)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 2 — Click the New button
            {
                content: "Click New",
                trigger: ".o_list_button_add",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Form is open in edit mode",
                trigger: ".o_form_view.o_form_editable",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 3 — Fill in the required fields
            {
                content: "Fill in Name",
                trigger: ".o_field_widget[name='name']",
                extra_trigger: ".o_form_view.o_form_editable",
                run: "text TOUR Section Create",
            },
            {
                content: "Fill in Code",
                trigger: ".o_field_widget[name='code']",
                extra_trigger: ".o_form_view.o_form_editable",
                run: "text /",
            },

            // Flow 4 — Set Sequence
            {
                content: "Set Sequence",
                trigger: ".o_field_widget[name='sequence']",
                extra_trigger: ".o_form_view.o_form_editable",
                run: "text 20",
            },

            // Flow 5 — Click Save
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },

            // Post-Condition — a new active section is created
            {
                content: "Record is saved",
                trigger: ".o_form_view.o_form_readonly",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/user_group_section/02-edit.md
    tour.register(
        "ssi_user_group_section_user_group_section_edit",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
            // Flow 1 — Open the User Group Sections menu (developer mode)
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
                content: "Open the User Group Sections menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_user_group_section.user_group_section_menu"]',
            },
            {
                content: "User Group Sections list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(User Group Sections)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 2 — Find and open the record
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(TOUR Section Edit) .o_data_cell:first",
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

            // Flow 4 — Change the fields
            {
                content: "Change the Name",
                trigger: ".o_field_widget[name='name']",
                extra_trigger: ".o_form_view.o_form_editable",
                run: "text TOUR Section Renamed",
            },

            // Flow 5 — Click Save
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },

            // Post-Condition — the record is updated
            {
                content: "Record shows the new name",
                trigger:
                    ".o_form_view.o_form_readonly .o_field_widget[name='name']:contains(TOUR Section Renamed)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/user_group_section/03-delete.md
    tour.register(
        "ssi_user_group_section_user_group_section_delete",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
            // Flow 1 — Open the User Group Sections menu (developer mode)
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
                content: "Open the User Group Sections menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_user_group_section.user_group_section_menu"]',
            },
            {
                content: "User Group Sections list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(User Group Sections)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 2 — Find and open the record
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(TOUR Section Delete) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Record is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 3 — Click Action > Delete
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
            },
            {
                content: "Click Delete",
                trigger: ".o_cp_action_menus .o_menu_item a",
                run: function () {
                    $(".o_cp_action_menus .o_menu_item a")
                        .filter(function () {
                            return $(this).text().trim() === "Delete";
                        })[0]
                        .click();
                },
            },

            // Flow 4 — Click OK to confirm
            {
                content: "Confirm deletion",
                trigger: ".modal-footer button.btn-primary",
                in_modal: true,
            },

            // Post-Condition — the record is removed
            {
                content: "Return to the list",
                trigger:
                    ".breadcrumb-item.o_back_button a:contains(User Group Sections)",
                extra_trigger: "body:not(:has(.modal))",
            },
            {
                content: "Record is removed from the list",
                trigger:
                    ".o_list_view:not(:has(.o_data_row:contains(TOUR Section Delete)))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/user_group_section/04-deactivate.md
    tour.register(
        "ssi_user_group_section_user_group_section_deactivate",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
            // Flow 1 — Open the User Group Sections menu (developer mode)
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
                content: "Open the User Group Sections menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_user_group_section.user_group_section_menu"]',
            },
            {
                content: "User Group Sections list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(User Group Sections)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 2 — Find and open the record
            {
                content: "Open the record",
                trigger:
                    ".o_data_row:contains(TOUR Section Deactivate) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Record is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 3 — Click Action > Archive
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
            },
            {
                content: "Click Archive",
                trigger: ".o_cp_action_menus .o_menu_item a",
                run: function () {
                    $(".o_cp_action_menus .o_menu_item a")
                        .filter(function () {
                            return $(this).text().trim() === "Archive";
                        })[0]
                        .click();
                },
            },

            // Flow 4 — Click OK to confirm
            {
                content: "Confirm archiving",
                trigger: ".modal-footer button.btn-primary",
                in_modal: true,
            },

            // Post-Condition — the Archived ribbon is shown
            {
                content: "Archived ribbon is displayed",
                trigger: ".o_form_view .ribbon:visible:contains(Archived)",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    // IK: docs/user_group_section/05-activate.md
    tour.register(
        "ssi_user_group_section_user_group_section_activate",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
            // Flow 1 — Open the User Group Sections menu (developer mode)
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
                content: "Open the User Group Sections menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_user_group_section.user_group_section_menu"]',
            },
            {
                content: "User Group Sections list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(User Group Sections)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 2 — Enable the Archived filter
            {
                content: "Open the Filters menu",
                trigger: ".o_search_options .o_filter_menu button",
                run: function () {
                    this.$anchor[0].click();
                },
            },
            {
                content: "Enable the Archived filter",
                trigger: ".o_filter_menu .dropdown-item:contains(Archived)",
                run: function () {
                    this.$anchor[0].click();
                },
            },
            {
                content: "Archived filter is active",
                trigger: ".o_facet_values:contains(Archived)",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 3 — Find and open the record
            {
                content: "Open the record",
                trigger:
                    ".o_data_row:contains(TOUR Section Activate) .o_data_cell:first",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Record is open",
                trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },

            // Flow 4 — Click Action > Unarchive (no confirmation dialog)
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
            },
            {
                content: "Click Unarchive",
                trigger: ".o_cp_action_menus .o_menu_item a",
                run: function () {
                    $(".o_cp_action_menus .o_menu_item a")
                        .filter(function () {
                            return $(this).text().trim() === "Unarchive";
                        })[0]
                        .click();
                },
            },

            // Post-Condition — the Archived ribbon disappears
            {
                content: "Archived ribbon is gone",
                trigger: ".o_form_view:not(:has(.ribbon:visible:contains(Archived)))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
