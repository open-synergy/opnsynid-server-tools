/* Copyright 2026 OpenSynergy Indonesia
 * Copyright 2026 PT. Simetri Sinergi Indonesia
 * License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl). */
odoo.define("ssi_base_import_xml.base_import_xml_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/base_import_xml/01-import-xml.md
    //
    // Deliberate limit: the tour stops once the dialog is open and then
    // discards it. Flow 3-4 of the work instruction (upload the file, click
    // Import) are outside the reach of a tour for a file upload wizard;
    // "action_import" is covered by the unit tests in
    // tests/test_ssi_base_import_xml.py.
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
            {
                content: "The import dialog is displayed",
                trigger: ".o_form_view .o_field_binary_file",
                run: function () {
                    // Assertion only.
                },
            },
            // Flow 3 and Flow 4 are not exercised, see the note above.
            {
                content: "Close the dialog",
                trigger: ".modal-footer button[special='cancel']",
            },
            {
                content: "The dialog is closed",
                trigger: "body:not(:has(.modal))",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
