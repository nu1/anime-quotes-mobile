import Constants from 'expo-constants';
import uuid from 'react-native-uuid';
// amplify imports
import { generateClient } from 'aws-amplify/data';
import { type Schema } from '@/amplify/data/resource'
// firebase imports
import database from '@react-native-firebase/database';

const client = generateClient<Schema>();
const PAGINATION_LIMIT = 10;

type StoryData = {
    title: string,
    character: string,
    quote: string,
    synopsis: string,
    characterThumbnailUrl: string,
    storyThumbnailUrl: string
}

export type FetchToken =  string | null | undefined;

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

    const fetchStoriesAmplify = async (nextToken?: FetchToken) => {
        let stories: Schema['Story']['type'][] = [];
        let token;
        try {
            const {data , nextToken : nextTokenRtn} = await client.models.Story.list({
                limit: PAGINATION_LIMIT,
                nextToken: nextToken
            });
            stories = data;
            token = nextTokenRtn;
        } catch (error) {
            console.log(error);
        } finally {
            return {stories, token};
        }

    }

    const fetchStoriesFirebase = async () => {
    }

    const fetchStories = async (nextToken?:FetchToken) => {
        if(Constants.expoConfig?.extra?.backend === "firebase"){
            return fetchStoriesAmplify(nextToken);
        } else if (Constants.expoConfig?.extra?.backend === "amplify"){
            return fetchStoriesAmplify(nextToken);
        }
    }


    return { createStory, fetchStories };
}