import { NativeModules } from 'react-native';

const { RNInstalledGetApps } = NativeModules;

export function getApps() {
  return RNInstalledGetApps.getApps();
}

export function getNonSystemApps() {
  return RNInstalledGetApps.getNonSystemApps();
}

export function getSystemApps() {
  return RNInstalledGetApps.getSystemApps();
}

export default { getApps, getNonSystemApps, getSystemApps };
