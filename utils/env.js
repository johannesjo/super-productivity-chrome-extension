// tiny wrapper with default env vars
module.exports = {
  NODE_ENV: (process.env.NODE_ENV || "development"),
  // chrome | firefox
  TARGET: (process.env.TARGET || "chrome"),
  PORT: (process.env.PORT || 3123)
};
