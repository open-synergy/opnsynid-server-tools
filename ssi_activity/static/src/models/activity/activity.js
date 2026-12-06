odoo.define("ssi_activity/static/src/models/activity/activity.js", function (require) {
    "use strict";

    const {
        registerClassPatchModel,
        registerFieldPatchModel,
        registerInstancePatchModel,
    } = require("mail/static/src/model/model_core.js");
    const {attr} = require("mail/static/src/model/model_field.js");

    registerClassPatchModel(
        "mail.activity",
        "ssi_activity/static/src/models/activity/activity.js",
        {
            /**
             * Carry the priority sent by the server into the model.
             *
             * @override
             * @param {Object} data
             * @returns {Object}
             */
            convertData(data) {
                const data2 = this._super(data);
                if ("priority" in data) {
                    data2.priority = data.priority;
                }
                return data2;
            },
        }
    );

    registerFieldPatchModel(
        "mail.activity",
        "ssi_activity/static/src/models/activity/activity.js",
        {
            /**
             * Priority of the activity: "0" (Low) to "3" (Very High).
             */
            priority: attr({
                default: "0",
            }),
        }
    );

    registerInstancePatchModel(
        "mail.activity",
        "ssi_activity/static/src/models/activity/activity.js",
        {
            /**
             * Save a new priority on the server, then show it.
             *
             * @param {String} value the new priority, "0" to "3"
             */
            async updatePriority(value) {
                await this.async(() =>
                    this.env.services.rpc({
                        model: "mail.activity",
                        method: "write",
                        args: [[this.id], {priority: value}],
                    })
                );
                this.update({priority: value});
            },
        }
    );
});
