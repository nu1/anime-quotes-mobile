import 'react-native-get-random-values';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import { Amplify } from 'aws-amplify';
import { getAuth, connectAuthEmulator } from '@react-native-firebase/auth';
import { getDatabase, connectDatabaseEmulator } from '@react-native-firebase/database';

const backend = Constants.expoConfig?.extra?.backend;
const amplifyOutputs = Constants.expoConfig?.extra?.amplifyOutputs;

let firebaseEmulatorConnected = false;

if (backend === 'amplify') {
  if (amplifyOutputs && Object.keys(amplifyOutputs).length > 0) {
    Amplify.configure(amplifyOutputs);
  } else {
    console.warn(
      'Amplify backend selected, but amplify_outputs.json is missing or empty. Run "npm run amplify:sandbox" to generate it.'
    );
  }
} else if (backend === 'firebase') {
  /**
   * [FIRApp configure] is defined in the AppDelegate of the iOS project,
   * and Android does not require explicit JS initialization.
   */
  if (Constants.expoConfig?.extra?.firebaseEmulator && !firebaseEmulatorConnected) {
    const emulatorHost =
      Constants.expoConfig?.extra?.firebaseEmulatorHost ||
      (Platform.OS === 'android' ? '10.0.2.2' : '127.0.0.1');
    connectAuthEmulator(getAuth(), `http://${emulatorHost}:9099`);
    connectDatabaseEmulator(getDatabase(), emulatorHost, 9000);
    firebaseEmulatorConnected = true;
    console.log(`Connected Firebase Auth & RTDB to local emulator at ${emulatorHost}`);
  }
}
