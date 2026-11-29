
# react-native-installed-getapps [![npm](https://img.shields.io/npm/v/react-native-installed-getapps.svg)](https://www.npmjs.com/package/react-native-installed-getapps)

## Getting started

`$ npm install react-native-installed-getapps --save`

### Mostly automatic installation

`$ react-native link react-native-installed-getapps`

### Manual installation



#### Android

1. Open up `android/app/src/main/java/[...]/MainActivity.java`
  - Add `import com.winplaybox.installedgetapps.RNInstalledGetAppsPackage;` to the imports at the top of the file
  - Add `new RNInstalledGetAppsPackage()` to the list returned by the `getPackages()` method
2. Append the following lines to `android/settings.gradle`:
  	```
  	include ':react-native-installed-getapps'
  	project(':react-native-installed-getapps').projectDir = new File(rootProject.projectDir, 	'../node_modules/react-native-installed-getapps/android')
  	```
3. Insert the following lines inside the dependencies block in `android/app/build.gradle`:
  	```
      implementation project(':react-native-installed-getapps')
  	```


## Methods

#### 1 - getApps()
#### 2 - getNonSystemApps()
#### 3 - getSystemApps()

## Return Result 

- packageName
- versionName
- versionCode
- firstInstallTime
- lastUpdateTime
- appName
- icon // Base64
- apkDir
- size // Bytes


## Usage
```javascript
import RNInstalledGetApps from 'react-native-installed-getapps';


RNInstalledGetApps.getApps()
      .then(apps => {
        this.setState({apps})
      })
      .catch(error => {
        alert(error);
      });

```

## Android 11+ visibility

Since Android 11 an app only sees other packages if it declares `QUERY_ALL_PACKAGES` (included in this library's manifest) or `<queries>` entries. Google Play restricts `QUERY_ALL_PACKAGES`: declare the use case in Play Console, or remove it with `tools:node="remove"` and use `<queries>` instead.

## Changelog

### 2.0.0
- AGP 8, SDK 35, namespace set; removed `createJSModules` (removed from React Native).
- `versionCode` now uses `longVersionCode` on API 28+.
- Added TypeScript types, named + default exports (`import { getApps } from 'react-native-installed-getapps'`).
- CI, weekly Dependabot, npm publish workflow.
