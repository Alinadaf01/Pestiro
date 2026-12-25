"use strict";

module.exports = {
  meta: {
    name: "@pestiro/eslint-plugin-no-hardcoding",
  },
  rules: {
    "no-hex-colors": require("./no-hex-colors"),
  },
};
