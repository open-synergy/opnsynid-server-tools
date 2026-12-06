odoo.define("ssi_activity.activity_tests", function (require) {
    "use strict";
    /* global QUnit*/

    const Activity = require("ssi_activity/static/src/components/activity/activity.js");
    const {
        afterEach,
        afterNextRender,
        beforeEach,
        createRootComponent,
        start,
    } = require("mail/static/src/utils/test_utils.js");

    const STAR = ".o_Activity_priorityStar";
    const FULL_STAR = STAR + ".fa-star";

    QUnit.module("ssi_activity", {}, function () {
        QUnit.module(
            "activity priority",
            {
                beforeEach() {
                    beforeEach(this);

                    // Calls of ``write`` intercepted by the mocked server.
                    this.writes = [];

                    /**
                     * Mount an activity of the chatter.
                     *
                     * @param {Object} values values of the activity model
                     */
                    this.createActivityComponent = async function (values) {
                        const self = this;
                        const {env, widget} = await start({
                            data: this.data,
                            async mockRPC(route, args) {
                                if (
                                    args.model === "mail.activity" &&
                                    args.method === "write"
                                ) {
                                    self.writes.push(args.args);
                                    return true;
                                }
                                return this._super(...arguments);
                            },
                        });
                        this.env = env;
                        this.widget = widget;
                        const activity = this.env.models["mail.activity"].create(
                            Object.assign(
                                {
                                    id: 12,
                                    canWrite: true,
                                    thread: [
                                        [
                                            "insert",
                                            {
                                                id: 42,
                                                model: "res.partner",
                                            },
                                        ],
                                    ],
                                },
                                values
                            )
                        );
                        await createRootComponent(this, Activity, {
                            props: {activityLocalId: activity.localId},
                            target: this.widget.el,
                        });
                        return activity;
                    };
                },
                afterEach() {
                    afterEach(this);
                },
            },
            function () {
                QUnit.test("priority 2 shows two full stars", async function (assert) {
                    assert.expect(2);

                    await this.createActivityComponent({priority: "2"});
                    assert.strictEqual(
                        document.querySelectorAll(FULL_STAR).length,
                        2,
                        "two stars should be full"
                    );
                    assert.strictEqual(
                        document.querySelectorAll(STAR + ".fa-star-o").length,
                        1,
                        "one star should be empty"
                    );
                });

                QUnit.test("clicking a star saves the priority", async function (
                    assert
                ) {
                    assert.expect(3);

                    await this.createActivityComponent({priority: "2"});
                    await afterNextRender(() =>
                        document.querySelector(STAR + "[data-priority='3']").click()
                    );
                    assert.deepEqual(
                        this.writes,
                        [[[12], {priority: "3"}]],
                        "the priority should be written once"
                    );
                    assert.strictEqual(
                        document.querySelectorAll(FULL_STAR).length,
                        3,
                        "three stars should be full"
                    );
                    assert.strictEqual(
                        document.querySelectorAll(STAR + ".fa-star-o").length,
                        0,
                        "no star should be empty"
                    );
                });

                QUnit.test(
                    "clicking the active star gives back the first priority",
                    async function (assert) {
                        assert.expect(2);

                        await this.createActivityComponent({priority: "3"});
                        await afterNextRender(() =>
                            document.querySelector(STAR + "[data-priority='3']").click()
                        );
                        assert.deepEqual(
                            this.writes,
                            [[[12], {priority: "0"}]],
                            "the first priority should be written"
                        );
                        assert.strictEqual(
                            document.querySelectorAll(FULL_STAR).length,
                            0,
                            "no star should be full"
                        );
                    }
                );

                QUnit.test(
                    "stars cannot be clicked without write access",
                    async function (assert) {
                        assert.expect(3);

                        await this.createActivityComponent({
                            canWrite: false,
                            priority: "2",
                        });
                        assert.strictEqual(
                            document.querySelectorAll(STAR + ".o-clickable").length,
                            0,
                            "stars should not be clickable"
                        );
                        document.querySelector(STAR + "[data-priority='3']").click();
                        assert.strictEqual(
                            this.writes.length,
                            0,
                            "nothing should be written"
                        );
                        assert.strictEqual(
                            document.querySelectorAll(FULL_STAR).length,
                            2,
                            "the stars should not change"
                        );
                    }
                );
            }
        );
    });
});
