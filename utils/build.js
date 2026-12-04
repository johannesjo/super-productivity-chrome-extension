var webpack = require("webpack"),
  env = require("./env"),
  config = require("../webpack.config");

if (!['chrome', 'firefox'].includes(env.TARGET)) {
  throw new Error(`Unknown TARGET "${env.TARGET}". Use "chrome" or "firefox".`);
}

delete config.chromeExtensionBoilerplate;

webpack(
  config,
  function(err) {
    if (err) throw err;
  }
);
