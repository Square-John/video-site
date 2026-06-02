/* eslint-env node */
require("@rushstack/eslint-patch/modern-module-resolution");

module.exports = {
    root: true,
    extends: [
        "plugin:vue/essential",
        "eslint:recommended",
        "@vue/eslint-config-prettier",
    ],

    rules: {
        indent: ["error", 4], // 缩进 4 个空格
        "linebreak-style": "off", // 不检查换行符类型
    },
};
