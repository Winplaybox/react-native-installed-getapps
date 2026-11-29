export interface InstalledApp {
  packageName: string;
  versionName: string | null;
  versionCode: number;
  firstInstallTime: number;
  lastUpdateTime: number;
  appName: string;
  /** Base64 encoded PNG */
  icon: string;
  apkDir: string;
  /** APK size in bytes */
  size: number;
}

export function getApps(): Promise<InstalledApp[]>;
export function getNonSystemApps(): Promise<InstalledApp[]>;
export function getSystemApps(): Promise<InstalledApp[]>;

declare const _default: {
  getApps: typeof getApps;
  getNonSystemApps: typeof getNonSystemApps;
  getSystemApps: typeof getSystemApps;
};
export default _default;
