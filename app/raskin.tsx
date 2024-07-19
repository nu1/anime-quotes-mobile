import { View, StyleSheet, Text, Image, FlatList, ActivityIndicator, Button, useWindowDimensions } from "react-native";
import type { Schema } from "../amplify/data/resource";
import { generateClient } from "aws-amplify/data";
import { useEffect, useState } from "react";
import { router } from "expo-router";
const client = generateClient<Schema>();


export default function RaskinScreen() {

  const [hasMorePages, setHasMorePages] = useState(true);
  const [data, setData] = useState<Schema["Story"]["type"][]>([]);
  const [pageTokens, setPageTokens] = useState<(string | null)[]>([null]);

  const {width, height} = useWindowDimensions();

const fetchStories = async () => {
  const {
    data: stories,
    nextToken, // Repeat this API call with the nextToken until the returned nextToken is `null`
    errors
  } = await client.models.Story.list({
    limit: 10, // default value is 100
    nextToken: pageTokens[pageTokens.length - 1]
  });

  if (!nextToken) {
    setHasMorePages(false);
  }

  setPageTokens([...pageTokens, nextToken ?? null]);

  console.log(stories);
  setData([...data, ...stories]);
}


  const renderItem = ({ item } : {item: Schema["Story"]["type"]}) => {
    console.log(item);
    return (
      <View style={[styles.pageContainer, {height, width}]}>
        <Image source={{uri: `https://picsum.photos/${width}/${height}?blur`}} style={{width, height, position:'absolute'}} />
        <Text>{item.title}</Text>
        <Image source={{uri: item.characterThumbnailUrl!}} style={{width: 50, height: 50}} />
        <Text>{item.character}</Text>
      </View>
    );
  }

  useEffect(() => {
    fetchStories()
  },[]);


 const close = () => {
   router.replace('Menu');
  }

  return (
    <View style={styles.container}>
      <FlatList
      keyExtractor={(item) => item.id}
      data={data}
      renderItem={renderItem}
      onEndReached={fetchStories}
      pagingEnabled={true}
      initialNumToRender={5}
      windowSize={3}
    />
    </View>
  );
}


const styles = StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      height:'100%',
      backgroundColor: 'yellow',
      justifyContent: 'center',
      alignItems: 'center',
    },
    pageContainer: {
      justifyContent: 'center',
      backgroundColor: 'red',
      alignItems: 'center',
    },
  });
  