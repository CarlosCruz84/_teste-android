const { withGradleProperties } = require('expo/config-plugins');

const cmakeVersion = '3.31.6';

module.exports = function withRecentCmake(config) {
  return withGradleProperties(config, (config) => {
    const property = config.modResults.find(
      (item) => item.type === 'property' && item.key === 'android.cmakeVersion'
    );

    if (property) {
      property.value = cmakeVersion;
    } else {
      config.modResults.push({
        type: 'property',
        key: 'android.cmakeVersion',
        value: cmakeVersion,
      });
    }

    return config;
  });
};
