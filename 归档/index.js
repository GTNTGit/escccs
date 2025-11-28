/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

// 初始化 i18n
import './src/i18n';

AppRegistry.registerComponent(appName, () => App);
