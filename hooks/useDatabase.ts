import Constants from 'expo-constants';
import uuid from 'react-native-uuid';
// amplify imports
import { generateClient } from 'aws-amplify/data';
import { type Schema } from '@/amplify/data/resource'
// firebase imports
import {
    getDatabase,
    ref,
    set,
    query,
    orderByKey,
    startAt,
    limitToFirst,
    get,
} from '@react-native-firebase/database';
import axios from 'axios';

import { type StoryDataType } from '@/types/story';
export type { StoryDataType };

let client: ReturnType<typeof generateClient<Schema>> | null = null;
const getAmplifyClient = () => {
    if (!client) {
        client = generateClient<Schema>();
    }
    return client;
};
const PAGINATION_LIMIT = 10;

const BASE_URL = Constants.expoConfig?.extra?.baseUrl;
const BACKEND = Constants.expoConfig?.extra?.backend;

export type FetchTokenType = string | null | undefined;

export type StoryType = (StoryDataType & { storyId?: string; _id?: string }) | Schema['Story']['type'];

export function useDatabase() {
    const createStoryAmplify = async (storyData: Schema['Story']['createType']) => {
        const { errors, data: newStory } = await getAmplifyClient().models.Story.create(storyData);
        console.log(newStory);
        if (errors?.length) {
            throw new Error(errors.map((e) => e.message).join(', '));
        }
        return newStory;
    }

    const createStoryFirebase = async (storyData: StoryDataType) => {
        const storyId = uuid.v4();
        const storyDataWithId = { storyId, ...storyData };
        await set(ref(getDatabase(), 'stories/' + storyId), storyDataWithId);
        return storyDataWithId;
    }

    const createStoryBare = async (storyData: StoryDataType) => {
        const ADD_STORY = `${BASE_URL}/story/add`;
        const res = await axios.post(ADD_STORY, storyData);
        return res.data;
    }

    const createStory = async (storyData: StoryDataType) => {
        if (BACKEND === "firebase") {
            return await createStoryFirebase(storyData);
        } else if (BACKEND === "amplify") {
            return await createStoryAmplify(storyData);
        } else if (BACKEND === "bare") {
            return await createStoryBare(storyData);
        }
        throw new Error(`Unsupported backend: ${String(BACKEND)}`);
    }

    const fetchStoriesAmplify = async (nextToken?: FetchTokenType) => {
        let stories: Schema['Story']['type'][] = [];
        let token;
        try {
            const { data, nextToken: nextTokenRtn } = await getAmplifyClient().models.Story.list({
                limit: PAGINATION_LIMIT,
                nextToken: nextToken
            });
            stories = data;
            token = nextTokenRtn;
        } catch (error) {
            console.log(error);
        } finally {
            return { stories, token };
        }

    }

    const fetchStoriesFirebase = async (nextToken?: FetchTokenType) => {
        const fbPaginationLimit = PAGINATION_LIMIT + 1; // this is a workaround to compoensate for the fact that rn-firebase does not support startAfter
        let stories: StoryType[] = [];
        let token;
        let snapshot;
        try {
            const db = getDatabase();
            const storiesRef = ref(db, 'stories');
            const q = nextToken
                ? query(storiesRef, orderByKey(), startAt(nextToken), limitToFirst(fbPaginationLimit))
                : query(storiesRef, orderByKey(), limitToFirst(fbPaginationLimit));
            snapshot = await get(q);
            snapshot.forEach((child) => {
                stories.push(child.val());
                return undefined;
            });
            if (stories.length === fbPaginationLimit) {
                const lastStory = stories.pop(); // remove the last story as it is the same as the first story in the next fetch
                token = (lastStory as any)?.storyId;
            }
        } catch (error) {
            console.log(error);
        } finally {
            return { stories, token };
        }
    }
    const fetchStoriesBare = async (nextToken?: FetchTokenType) => {
        const FETCH_STORIES = `${BASE_URL}/story/fetch`;
        let stories: StoryType[] = [];
        let token;
        try {
            const res = await axios.get(FETCH_STORIES, { params: { limit: PAGINATION_LIMIT, cursor: nextToken } });
            token = res?.data?.nextCursor;
            stories = res?.data?.stories ?? [];
        } catch (error) {
            console.log(error);
        } finally {
            return { stories, token };
        }

    }

    const fetchStories = async (nextToken?: FetchTokenType) => {
        if (BACKEND === "firebase") {
            return fetchStoriesFirebase(nextToken);
        } else if (BACKEND === "amplify") {
            return fetchStoriesAmplify(nextToken);
        } else if (BACKEND === "bare") {
            return fetchStoriesBare(nextToken)
        }
    }


    return { createStory, fetchStories };
}