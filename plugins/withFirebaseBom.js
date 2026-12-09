const { withProjectBuildGradle } = require('expo/config-plugins');

const withFirebaseBom = (config) => {
  return withProjectBuildGradle(config, (config) => {
    const overrideBlock = `
// Added by withFirebaseBom config plugin (Kotlin 2.2 compatibility for Expo SDK 58)
project.ext {
  set('react-native', [
    versions: [
      firebase: [
        bom: '34.19.0'
      ]
    ]
  ])
}
`;
    if (!config.modResults.contents.includes("bom: '34.19.0'")) {
      config.modResults.contents = overrideBlock + config.modResults.contents;
    }
    return config;
  });
};

module.exports = withFirebaseBom;
