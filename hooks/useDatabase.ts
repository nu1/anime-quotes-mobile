import Constants from 'expo-constants';
import uuid from 'react-native-uuid';
// amplify imports
import { generateClient } from 'aws-amplify/data';
import { type Schema } from '@/amplify/data/resource'
// firebase imports
import database from '@react-native-firebase/database';
import axios from 'axios';

const client = generateClient<Schema>();
const PAGINATION_LIMIT = 10;

const BASE_URL = Constants.expoConfig?.extra?.baseUrl;
const BACKEND = Constants.expoConfig?.extra?.backend;

type StoryDataType = {
    title: string,
    character: string,
    quote: string,
    synopsis: string,
    characterThumbnailUrl: string,
    storyThumbnailUrl: string
}

export type FetchTokenType =  string | null | undefined;

export type StoryType = StoryDataType & { storyId: string } | Schema['Story']['type'];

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

    const createStoryFirebase = async(storyData: StoryDataType) => {
        const storyId =  uuid.v4();
        const storyDataWithId = { storyId, ...storyData};
        try {
            const ref = 
            await database().ref('stories/' + storyId).set(storyDataWithId);
        } catch (error) {
            console.log(error);
        }
    }

    const createStoryBare = async(storyData: StoryDataType) => {
        const ADD_STORY = `${BASE_URL}/story/add`;
        try {
            const res = await axios.post(ADD_STORY, storyData);
            console.log(res);
        } catch (error) {
            console.log(error);
        }
    }

    const createStory = async(storyData: StoryDataType) => {
        if(BACKEND === "firebase"){
            createStoryFirebase(storyData);
        } else if (BACKEND === "amplify"){
            createStoryAmplify(storyData);
        } else if (BACKEND === "bare"){
            createStoryBare(storyData);
        }
    }

    const fetchStoriesAmplify = async (nextToken?: FetchTokenType) => {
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

    const fetchStoriesFirebase = async (nextToken?: FetchTokenType) => {
        const fbPaginationLimit = PAGINATION_LIMIT + 1; // this is a workaround to compoensate for the fact that rn-firebase does not support startAfter
        let stories: StoryType[] = [];
        let token;
        let snapshot;
        try {
            if(nextToken){
                snapshot = await database().ref('stories').orderByKey().startAt(nextToken).limitToFirst(fbPaginationLimit).once('value');
            }else{
                snapshot = await database().ref('stories').orderByKey().limitToFirst(fbPaginationLimit).once('value');
            }
            snapshot.forEach((child) => {
                stories.push(child.val());
                return undefined;
            });
            const lastStory = stories.pop(); // remove the last story as it is the same as the first story in the next fetch
            token = lastStory?.storyId;
        } catch (error) {
            console.log(error);
        } finally {
            return {stories, token};
        }
    }
    const fetchStoriesBare = async(nextToken?: FetchTokenType) => {
        const FETCH_STORIES = `${BASE_URL}/story/fetch`;
        let stories: StoryType[] = [];
        let token;
        try {
            const res = await axios.get(FETCH_STORIES, {params:{limit: PAGINATION_LIMIT, cursor:nextToken}});
            console.log(JSON.stringify(res.data, null, 2));
            token = res?.data?.nextCursor;
            stories = res?.data?.stories;
        } catch (error) {
            console.log(error);
        } finally {
            return {stories, token};
        }

    }

    const fetchStories = async (nextToken?:FetchTokenType) => {
        if(BACKEND === "firebase"){
            return fetchStoriesFirebase(nextToken);
        } else if (BACKEND === "amplify"){
            return fetchStoriesAmplify(nextToken);
        } else if (BACKEND === "bare"){
            return fetchStoriesBare(nextToken)
        }
    }


    return { createStory, fetchStories };
}