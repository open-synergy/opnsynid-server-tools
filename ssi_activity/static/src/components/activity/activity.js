odoo.define("ssi_activity/static/src/components/activity/activity.js", function (
    require
) {
    "use strict";

    const Activity = require("mail/static/src/components/activity/activity.js");
    const core = require("web.core");
    const {patch} = require("web.utils");

    const _t = core._t;

    patch(Activity, "ssi_activity/static/src/components/activity/activity.js", {
        /**
         * Describe the three priority stars of the activity.
         *
         * @returns {Object[]} one entry per star, with the priority
         *      ``value`` it stands for, its ``title`` and whether it is
         *      ``isFull``
         */
        getPriorityStars() {
            const titles = {
                1: _t("Medium"),
                2: _t("High"),
                3: _t("Very High"),
            };
            const priority = parseInt(this.activity.priority || "0", 10);
            return [1, 2, 3].map((value) => ({
                value: value,
                title: titles[value],
                isFull: value <= priority,
            }));
        },

        /**
         * Save the priority of the star that was clicked.
         *
         * Clicking the star that equals the current priority gives the
         * activity back its first priority, like the priority widget.
         *
         * @private
         * @param {MouseEvent} ev
         */
        async _onClickPriority(ev) {
            ev.preventDefault();
            const activity = this.activity;
            if (!activity || !activity.canWrite) {
                return;
            }
            const value = String(ev.currentTarget.dataset.priority);
            await activity.updatePriority(activity.priority === value ? "0" : value);
        },
    });

    return Activity;
});
