"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = onComponentSave;
function onComponentSave(config, options) {
    return [
        {
            type: "ON_COMPONENT_SAVE",
            meta: { key: options.key },
            payload: config,
        },
    ];
}
//# sourceMappingURL=onComponentSave.js.map