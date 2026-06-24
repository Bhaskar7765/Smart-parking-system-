/**
 * Node-RED settings file (CommonJS).
 *
 * This exists to fix an ES module/CommonJS conflict in this repository where
 * the root package.json sets "type": "module".
 *
 * If Node-RED is launched with --settings node-red/settings.cjs it will load this
 * file correctly.
 */

module.exports = {
    flowFile: "flows.json",
    flowFilePretty: true,

    uiPort: process.env.PORT || 1880,

    diagnostics: {
        enabled: true,
        ui: true,
    },

    runtimeState: {
        enabled: false,
        ui: false,
    },

    logging: {
        console: {
            level: "info",
            metrics: false,
            audit: false,
        },
    },

    exportGlobalContextKeys: false,

    externalModules: {},

    functionExternalModules: true,

    globalFunctionTimeout: 0,
    functionTimeout: 0,

    editorTheme: {
        palette: {},
        projects: { enabled: false, workflow: { mode: "manual" } },
        codeEditor: { lib: "monaco", options: {} },
        markdownEditor: { mermaid: { enabled: true } },
        multiplayer: { enabled: false },
    },

    debugMaxLength: 1000,
    mqttReconnectTime: 15000,
    serialReconnectTime: 15000,
};
