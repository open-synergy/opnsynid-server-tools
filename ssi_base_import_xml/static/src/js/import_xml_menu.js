odoo.define("ssi_base_import_xml.ImportXmlButton", function (require) {
    "use strict";

    const core = require("web.core");
    const session = require("web.session");
    const webClient = require("web.web_client");

    // Require ControlPanel to ensure it is loaded first so the qweb
    // template extension (which injects the button into ControlPanel) is applied.
    require("web.ControlPanel");

    // Use native addEventListener with capture=true on document.
    // Capture phase fires BEFORE bubble phase, so OWL's stopPropagation
    // in developer mode cannot block this handler.
    document.addEventListener(
        "click",
        function (ev) {
            if (!ev.target || !ev.target.closest(".o_button_import_xml")) {
                return;
            }
            if (!session.is_system) {
                return;
            }
            ev.stopPropagation();

            // Get the active model name from the URL hash
            // e.g. #action=203&model=res.partner&view_type=list
            var hash = window.location.hash.slice(1);
            var params = new URLSearchParams(hash);
            var modelName = params.get("model");
            if (!modelName) {
                // A list opened straight from an action URL has no "model"
                // in the hash yet, so ask the action manager instead.
                var action = webClient.action_manager.getCurrentAction();
                modelName = (action && action.res_model) || "";
            }

            // Trigger the wizard via core.bus which is handled by AbstractWebClient
            core.bus.trigger("do-action", {
                action: {
                    type: "ir.actions.act_window",
                    name: "Import from XML",
                    res_model: "base_import_xml",
                    view_mode: "form",
                    views: [[false, "form"]],
                    target: "new",
                    context: {default_model_name: modelName},
                },
            });
        },
        true
    );
});
