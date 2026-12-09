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
        const backend = Constants.expoConfig?.extra?.backend;
        if (backend === 'firebase') {
            await signInAnonymouslyFirebase();
        } else if (backend === 'amplify') {
            /**
             * Amplify Auth is configured to automatically obtain guest credentials once the device is online.
             * Fetch the current session to initialize guest identity credentials.
             */
            try {
                const session = await fetchAuthSession();
                console.log('User signed in anonymously via Cognito:', session.identityId ?? 'no identityId');
            } catch (error) {
                console.log('Cognito guest auth failed:', error);
            }
        }
    }

    return { signInAnonymously };

}