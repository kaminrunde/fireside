"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = onComponentInsert;
function onComponentInsert(config, options) {
    return [
        {
            type: "ON_COMPONENT_INSERT",
            meta: { key: options.key },
            payload: config,
        },
    ];
}
//# sourceMappingURL=onComponentInsert.js.map