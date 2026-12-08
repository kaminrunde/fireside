"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = onStoryInsert;
function onStoryInsert(config, options) {
    return [
        {
            type: "ON_STORY_INSERT",
            meta: { key: options.key },
            payload: config,
        },
    ];
}
//# sourceMappingURL=onStoryInsert.js.map