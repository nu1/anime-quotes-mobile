import Constants from 'expo-constants';
import { Amplify } from "aws-amplify";
import outputs from "./amplify_outputs.json";


if(Constants.expoConfig?.extra?.backend === "amplify"){
  Amplify.configure(outputs);
}else if(Constants.expoConfig?.extra?.backend === "firebase"){
/**
 *  [FIRApp configure] is defined in the AppDelegate.m file of the iOS project.
 *  and android dose not require explicit initialization.
 */
}