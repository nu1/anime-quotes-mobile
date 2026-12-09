import 'react-native-get-random-values';
import Constants from 'expo-constants';
import { Amplify } from 'aws-amplify';

const backend = Constants.expoConfig?.extra?.backend;
const amplifyOutputs = Constants.expoConfig?.extra?.amplifyOutputs;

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
}
