import Constants from 'expo-constants';
// firebase imports
import { getAuth, signInAnonymously as firebaseSignInAnonymously } from '@react-native-firebase/auth';

// amplify imports
import { fetchAuthSession } from 'aws-amplify/auth';

export function useAuthentication() {

    const signInAnonymouslyFirebase = async () => {
        try {
            const user = await firebaseSignInAnonymously(getAuth());
            console.log('User signed in anonymously via Firebase');
            console.log(user);
        } catch (error) {
            console.log(error);
        }
    }

    const signInAnonymously = async () => {
        if(Constants.expoConfig?.extra?.backend === "firebase"){
            signInAnonymouslyFirebase();
        } else if (Constants.expoConfig?.extra?.backend === "amplify"){
        /**
         * Amplify Auth is configured to automatically obtain guest credentials once the device is online.
         * So, there is no need to manually sign in anonymously.
         * Let's fetch the current session to see if the user is signed in.
         */
            const session = await fetchAuthSession();
            console.log('User signed in anonymously via Cognito');
            console.log(session);
        }
    }

    return { signInAnonymously };

}