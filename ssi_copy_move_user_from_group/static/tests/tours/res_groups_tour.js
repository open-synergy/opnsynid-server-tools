odoo.define("ssi_copy_move_user_from_group.res_groups_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    tour.register(
        "ssi_copy_move_user_from_group_res_groups_copy_users",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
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
                content: "Open the Groups menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="base.menu_action_res_groups"]',
            },
            {
                content: "Groups list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Groups)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Open the source group",
                trigger: ".o_data_row .o_data_cell:contains(AAA Tour Copy Source)",
            },
            {
                content: "Source group form is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(AAA Tour Copy Source)",
                extra_trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
                run: function () {
                    this.$anchor[0].click();
                },
            },
            {
                content: "Open the Copy/Move User From Group wizard",
                trigger:
                    ".o_cp_action_menus .o_menu_item a:contains(Copy/Move User From Group)",
                run: function () {
                    this.$anchor[0].click();
                },
            },
            {
                content: "Type the destination group",
                trigger: ".o_field_many2one[name='group_to_id'] input",
                run: "text AAA Tour Copy Destination",
            },
            {
                content: "Pick the destination group",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(AAA Tour Copy Destination)",
                in_modal: false,
            },
            {
                content: "Click Copy Users",
                trigger: ".modal-footer button[name='action_copy_users']",
            },
            {
                content: "Wizard is closed and the member stays in the source group",
                trigger: ".o_form_view .o_data_row:contains(Tour Copy Member)",
                extra_trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );

    tour.register(
        "ssi_copy_move_user_from_group_res_groups_move_users",
        {
            test: true,
            url: "/web?debug=1",
        },
        [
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
                content: "Open the Groups menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="base.menu_action_res_groups"]',
            },
            {
                content: "Groups list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Groups)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Open the source group",
                trigger: ".o_data_row .o_data_cell:contains(AAA Tour Move Source)",
            },
            {
                content: "Source group form is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(AAA Tour Move Source)",
                extra_trigger: ".o_form_view",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
                run: function () {
                    this.$anchor[0].click();
                },
            },
            {
                content: "Open the Copy/Move User From Group wizard",
                trigger:
                    ".o_cp_action_menus .o_menu_item a:contains(Copy/Move User From Group)",
                run: function () {
                    this.$anchor[0].click();
                },
            },
            {
                content: "Type the destination group",
                trigger: ".o_field_many2one[name='group_to_id'] input",
                run: "text AAA Tour Move Destination",
            },
            {
                content: "Pick the destination group",
                trigger:
                    ".ui-autocomplete .ui-menu-item a:contains(AAA Tour Move Destination)",
                in_modal: false,
            },
            {
                content: "Click Move Users",
                trigger: ".modal-footer button[name='action_move_users']",
            },
            {
                content: "Wizard is closed and the member left the source group",
                trigger:
                    ".o_form_view:not(:has(.o_data_row:contains(Tour Move Member)))",
                extra_trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
