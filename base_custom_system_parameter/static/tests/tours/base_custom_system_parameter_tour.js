odoo.define("base_custom_system_parameter.base_custom_system_parameter_tour", function (
    require
) {
    "use strict";

    var tour = require("web_tour.tour");

    /**
     * Steps of "Open the Custom Parameters menu".
     *
     * @returns {Array} tour steps
     */
    function openMenuSteps() {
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
                content: "Open the Custom Parameters menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="base_custom_system_parameter.base_custom_system_parameter_menu"]',
            },
            {
                content: "Custom Parameters list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Custom Parameters)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
        ];
    }

    tour.register(
        "base_custom_system_parameter_base_custom_system_parameter_create",
        {test: true, url: "/web?debug=1"},
        openMenuSteps().concat([
            {
                content: "Click Create",
                trigger: ".o_list_button_add",
                extra_trigger: ".o_list_view",
            },
            {
                content: "Fill in the Key",
                trigger: ".o_form_editable .o_field_widget[name='key']",
                run: "text tour.parameter.create",
            },
            {
                content: "Fill in the Text",
                trigger: ".o_form_editable .o_field_widget[name='value']",
                run: "text TOUR-VALUE-CREATE",
            },
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },
            {
                content: "The new custom parameter is created",
                trigger:
                    ".o_form_view.o_form_readonly .o_field_widget[name='key']:contains(tour.parameter.create)",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );

    tour.register(
        "base_custom_system_parameter_base_custom_system_parameter_edit",
        {test: true, url: "/web?debug=1"},
        openMenuSteps().concat([
            {
                content: "Open the record",
                trigger: ".o_data_row:contains(tour.parameter.edit) .o_data_cell:first",
            },
            {
                content: "Click Edit",
                trigger: ".o_form_button_edit:enabled",
            },
            {
                content: "Change the Text",
                trigger: ".o_form_editable .o_field_widget[name='value']",
                run: "text TOUR-VALUE-AFTER",
            },
            {
                content: "Save the record",
                trigger: ".o_form_button_save",
            },
            {
                content: "The record is updated",
                trigger:
                    ".o_form_view.o_form_readonly .o_field_widget[name='value']:contains(TOUR-VALUE-AFTER)",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );

    tour.register(
        "base_custom_system_parameter_base_custom_system_parameter_delete",
        {test: true, url: "/web?debug=1"},
        openMenuSteps().concat([
            {
                content: "Open the record",
                trigger:
                    ".o_data_row:contains(tour.parameter.delete) .o_data_cell:first",
            },
            {
                content: "Open the Action menu",
                trigger: ".o_cp_action_menus button:contains(Action)",
                extra_trigger: ".o_form_view",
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
            {
                content: "Confirm the deletion",
                trigger: ".modal-footer button.btn-primary",
            },
            {
                content: "Return to the list",
                trigger: ".breadcrumb-item.o_back_button a:contains(Custom Parameters)",
                extra_trigger: "body:not(.modal-open)",
            },
            {
                content: "The record is removed",
                trigger:
                    ".o_list_view:not(:has(.o_data_row:contains(tour.parameter.delete)))",
                run: function () {
                    // Assertion only.
                },
            },
        ])
    );
});
