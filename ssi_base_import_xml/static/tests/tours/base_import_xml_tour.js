/* Copyright 2026 OpenSynergy Indonesia
 * Copyright 2026 PT. Simetri Sinergi Indonesia
 * License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl). */
odoo.define("ssi_base_import_xml.base_import_xml_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    var XML_CONTENT =
        '<?xml version="1.0" encoding="utf-8"?>' +
        "<odoo><data>" +
        '<record id="tour_import_xml_partner" model="res.partner">' +
        '<field name="name">Tour Import XML Partner</field>' +
        "</record>" +
        "</data></odoo>";

    // IK: docs/base_import_xml/01-import-xml.md
    tour.register(
        "ssi_base_import_xml_base_import_xml_import_xml",
        {
            test: true,
        },
        [
            // ── Flow 1 — Open the contact list. The app that carries the
            // Contacts menu is not a dependency of the module, so the list
            // is opened through its action (the tour url).
            {
                content: "Contact list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Customers)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 2 — Click the Import XML button.
            {
                content: "Click the Import XML button",
                trigger: ".o_control_panel .o_button_import_xml",
                extra_trigger: ".o_list_view",
            },
            // ── Flow 3 — Upload the XML file in the dialog.
            {
                content: "Upload the XML file",
                trigger: ".o_field_binary_file .o_select_file_button.btn-primary",
                run: function () {
                    var transfer = new DataTransfer();
                    transfer.items.add(
                        new File([XML_CONTENT], "tour_import.xml", {
                            type: "text/xml",
                        })
                    );
                    var $input = $(".modal:visible .o_input_file");
                    $input[0].files = transfer.files;
                    $input.trigger("change");
                },
            },
            {
                content: "The file is attached to the dialog",
                trigger: ".o_field_binary_file .o_clear_file_button",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 4 — Click Import.
            {
                content: "Click Import",
                trigger: ".modal-footer button[name='action_import']",
            },
            // ── Post-Condition — The result is shown in the Messages area.
            {
                content: "The import result is shown",
                trigger:
                    ".o_field_widget[name='error_message']:contains('Created:'):contains('Updated:')",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
