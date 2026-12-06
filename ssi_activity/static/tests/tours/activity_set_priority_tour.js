odoo.define("ssi_activity.mail_activity_set_priority_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/mail_activity/02-set-priority.md
    tour.register(
        "ssi_activity_mail_activity_set_priority",
        {
            test: true,
        },
        [
            // ── Flow 1 — Open the contact list. The Contacts app is not a
            // dependency of the module, so its menu may not exist; the list
            // is opened through the action of that menu (the tour url).
            {
                content: "Contacts list is displayed",
                trigger: ".o_control_panel .breadcrumb-item.active:contains(Contacts)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 2 — Open the contact.
            {
                content: "Open the contact",
                trigger: ".o_data_row:contains(Tour Priority Activity Partner)",
                extra_trigger: ".o_list_view",
            },
            // ── Flow 3 — The activity is listed with its stars.
            {
                content: "The activity is shown with one full star",
                trigger:
                    ".o_Activity:contains(Tour Star Activity) .o_Activity_priorityStar.fa-star[data-priority='1']",
                extra_trigger:
                    ".o_Activity:contains(Tour Star Activity) .o_Activity_priorityStar.fa-star-o[data-priority='3']",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 4 — Click the third star.
            {
                content: "Click the third priority star",
                trigger:
                    ".o_Activity:contains(Tour Star Activity) .o_Activity_priorityStar[data-priority='3']",
            },
            // ── Post-Condition — The three stars are full.
            {
                content: "The activity is shown with three full stars",
                trigger:
                    ".o_Activity:contains(Tour Star Activity) .o_Activity_priorityStar.fa-star[data-priority='3']",
                run: function () {
                    // Assertion only.
                },
            },
            // ── Flow 5 — Click the third star again.
            {
                content: "Click the third priority star again",
                trigger:
                    ".o_Activity:contains(Tour Star Activity) .o_Activity_priorityStar[data-priority='3']",
            },
            // ── Post-Condition — No star is full any more.
            {
                content: "The activity is shown with no full star",
                trigger:
                    ".o_Activity:contains(Tour Star Activity):not(:has(.o_Activity_priorityStar.fa-star))",
                extra_trigger:
                    ".o_Activity:contains(Tour Star Activity) .o_Activity_priorityStar.fa-star-o[data-priority='3']",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
