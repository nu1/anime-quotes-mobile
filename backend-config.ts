import Constants from 'expo-constants';
import { Amplify } from "aws-amplify";
import outputs from "./amplify_outputs.json";


if (Constants.expoConfig?.extra?.backend === "amplify") {
  if (outputs && Object.keys(outputs).length > 0) {
    Amplify.configure(outputs);
  } else {
    console.warn('Amplify backend selected, but amplify_outputs.json is empty.');
  }
} else if (Constants.expoConfig?.extra?.backend === "firebase") {
/**
 *  [FIRApp configure] is defined in the AppDelegate.m file of the iOS project.
 *  and android dose not require explicit initialization.
 */
}
