const {startCommand, bundleCommand} = require('@react-native/community-cli-plugin');
const {commands: androidCommands} = require('@react-native-community/cli-platform-android');

module.exports = {
  commands: [startCommand, bundleCommand, ...androidCommands],
};
