// metro.config.js (纯 CommonJS 格式)
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

// getDefaultConfig 必须是同步调用
const defaultConfig = getDefaultConfig(__dirname); 

const config = {};

module.exports = mergeConfig(defaultConfig, config);