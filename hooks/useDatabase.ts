import Constants from 'expo-constants';
import uuid from 'react-native-uuid';
// amplify imports
import { generateClient } from 'aws-amplify/data';
import { type Schema } from '@/amplify/data/resource'
// firebase imports
import database from '@react-native-firebase/database';

const client = generateClient<Schema>();

type StoryData = {
    title: string,
    character: string,
    quote: string,
    synopsis: string,
    characterThumbnailUrl: string,
    storyThumbnailUrl: string
}

export function useDatabase() {

    const createStoryAmplify = async(storyData:Schema['Story']['createType']) => {
        try {
            const { errors, data: newStory } = await client.models.Story.create(storyData);
            console.log(newStory);
            if(errors){
                console.log(errors);
            }
        } catch (error) {
            console.log(error);
        }

    }

    const createStoryFirebase = async(storyData: StoryData) => {
        const storyId = uuid.v4();
        const storyDataWithId = { storyId, ...storyData};
        try {
            await database().ref('stories/' + storyId).set(storyDataWithId);
        } catch (error) {
            console.log(error);
        }
    }

    const createStory = async(storyData: StoryData) => {
        if(Constants.expoConfig?.extra?.backend === "firebase"){
            createStoryFirebase(storyData);
        } else if (Constants.expoConfig?.extra?.backend === "amplify"){
            createStoryAmplify(storyData);
        }
    }

    return { createStory };
}