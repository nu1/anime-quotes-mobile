import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  Story: a
    .model({
      storyId: a.id().required(),
      title: a.string(),
      character: a.string(),
      quote: a.string(),
      synopsis: a.string(),
      characterThumbnailUrl: a.string(),
      storyThumbnailUrl: a.string(),
      backgroundImageUrl: a.string(),
    })
    .authorization((allow) => [allow.guest()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'iam',
  },
});