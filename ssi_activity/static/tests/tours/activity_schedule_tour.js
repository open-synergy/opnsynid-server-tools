odoo.define("ssi_activity.mail_activity_schedule_tour", function (require) {
    "use strict";

    var tour = require("web_tour.tour");

    // IK: docs/mail_activity/01-schedule.md
    tour.register(
        "ssi_activity_mail_activity_schedule",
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
                trigger: ".o_data_row:contains(Tour Schedule Activity Partner)",
                extra_trigger: ".o_list_view",
            },
            // ── Flow 3 — Click Schedule activity in the chatter.
            {
                content: "Click the Schedule activity button",
                trigger: ".o_ChatterTopbar_buttonScheduleActivity",
                extra_trigger: ".o_form_view .o_Chatter",
            },
            // ── Flow 4 — Fill in the Summary field.
            {
                content: "Fill in the Summary field",
                trigger: ".o_field_widget[name='summary']",
                run: "text Tour Scheduled Activity",
            },
            // ── Flow 5 — Click the second star of the Priority field.
            {
                content: "Click the second priority star",
                trigger:
                    ".o_field_widget[name='priority'] .o_priority_star[data-index='2']",
            },
            // ── Flow 6 — Click the Schedule button.
            {
                content: "Click the Schedule button",
                trigger:
                    ".modal-footer button[name='action_close_dialog']:contains(Schedule)",
            },
            // ── Post-Condition — The activity is listed in the chatter with
            // two full stars.
            {
                content: "The activity is shown with two full stars",
                trigger:
                    ".o_Activity:contains(Tour Scheduled Activity) .o_Activity_priorityStar.fa-star[data-priority='2']",
                extra_trigger:
                    ".o_Activity:contains(Tour Scheduled Activity) .o_Activity_priorityStar.fa-star-o[data-priority='3']",
                run: function () {
                    // Assertion only.
                },
            },
        ]
    );
});
