const { withAppBuildGradle } = require("@expo/config-plugins");

module.exports = function withPingRedirectScheme(config) {
  return withAppBuildGradle(config, (config) => {
    const scheme = config.scheme;

    if (!scheme || typeof scheme !== "string") {
      throw new Error(
        "Expo app scheme is required for Ping OIDC redirect handling.",
      );
    }

    config.modResults.contents = config.modResults.contents.replace(
      /defaultConfig\s*\{/,
      `defaultConfig {
        manifestPlaceholders = [appRedirectUriScheme: "${scheme}"]`,
    );

    return config;
  });
};
