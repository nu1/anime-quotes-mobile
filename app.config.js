const fs = require('fs');
const path = require('path');

const iosGoogleServicesPath = './config/firebase/GoogleService-Info.plist';
const androidGoogleServicesPath = './config/firebase/google-services.json';
const amplifyOutputsPath = path.resolve(__dirname, 'amplify_outputs.json');

function loadAmplifyOutputs() {
  if (!fs.existsSync(amplifyOutputsPath)) {
    return null;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(amplifyOutputsPath, 'utf8'));
    if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
      return parsed;
    }
  } catch (err) {
    console.warn('Failed to parse amplify_outputs.json:', err.message);
  }
  return null;
}

module.exports = ({ config }) => {
  const backend = process.env.BACKEND || process.env.EXPO_PUBLIC_BACKEND || 'bare';
  const baseUrl = process.env.BASE_URL || process.env.EXPO_PUBLIC_BASE_URL || 'http://localhost:3000';
  const bundleId = process.env.APP_BUNDLE_ID || 'com.animequotes.mobile';
  const easProjectId = process.env.EAS_PROJECT_ID;
  const firebaseEmulator =
    process.env.FIREBASE_EMULATOR === 'true' ||
    process.env.EXPO_PUBLIC_FIREBASE_EMULATOR === 'true';
  const firebaseEmulatorHost =
    process.env.FIREBASE_EMULATOR_HOST || process.env.EXPO_PUBLIC_FIREBASE_EMULATOR_HOST;

  const hasIosGoogleServices = fs.existsSync(path.resolve(__dirname, iosGoogleServicesPath));
  const hasAndroidGoogleServices = fs.existsSync(path.resolve(__dirname, androidGoogleServicesPath));
  const hasFirebaseConfig = hasIosGoogleServices || hasAndroidGoogleServices;
  const amplifyOutputs = backend === 'amplify' ? loadAmplifyOutputs() : null;

  const plugins = [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash.gif',
        resizeMode: 'contain',
        backgroundColor: '#ffffff',
      },
    ],
    ...(hasFirebaseConfig ? ['@react-native-firebase/app', '@react-native-firebase/auth'] : []),
    './plugins/withFirebaseBom',
    [
      'expo-build-properties',
      {
        ios: {
          useFrameworks: 'dynamic',
        },
      },
    ],
  ];

  return {
    ...config,
    name: 'anime-quotes-mobile',
    slug: 'anime-quotes-mobile',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: 'animequotes',
    userInterfaceStyle: 'automatic',
    ios: {
      supportsTablet: true,
      bundleIdentifier: bundleId,
      ...(hasIosGoogleServices ? { googleServicesFile: iosGoogleServicesPath } : {}),
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/images/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },
      package: bundleId,
      ...(hasAndroidGoogleServices ? { googleServicesFile: androidGoogleServicesPath } : {}),
    },
    web: {
      bundler: 'metro',
      output: 'static',
      favicon: './assets/images/favicon.png',
    },
    plugins,
    experiments: {
      typedRoutes: true,
    },
    extra: {
      backend,
      baseUrl,
      ...(firebaseEmulator ? { firebaseEmulator: true } : {}),
      ...(firebaseEmulatorHost ? { firebaseEmulatorHost } : {}),
      ...(amplifyOutputs ? { amplifyOutputs } : {}),
      ...(easProjectId ? { eas: { projectId: easProjectId } } : {}),
    },
    ...(easProjectId
      ? {
          updates: {
            url: `https://u.expo.dev/${easProjectId}`,
          },
        }
      : {}),
    runtimeVersion: {
      policy: 'appVersion',
    },
  };
};
