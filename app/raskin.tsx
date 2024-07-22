import { View, StyleSheet, Text, Image, FlatList, ActivityIndicator, Button, useWindowDimensions } from "react-native";
import type { Schema } from "../amplify/data/resource";
import { generateClient } from "aws-amplify/data";
import { useEffect, useRef, useState } from "react";
import { router } from "expo-router";
import StoryView from "@/components/StoryView";
import { useDatabase, FetchToken } from "@/hooks/useDatabase";
const client = generateClient<Schema>();


export default function RaskinScreen() {

  const [data, setData] = useState<Schema["Story"]["type"][]>([]);
  const tokenRef = useRef<FetchToken>(null);

  const {width, height} = useWindowDimensions();
  const {fetchStories} = useDatabase();

const onEndReached = async () => {
  if(tokenRef.current){
    fetchData();
  }
}

const fetchData = async () => {
  const res = await fetchStories(tokenRef.current);
  console.log(res?.stories.length, );
  const token = res?.token;
  const stories = res?.stories ?? [];
  tokenRef.current = token;
  setData([...data, ...stories]);

}


const renderItem = ({ item } : {item: Schema["Story"]["type"]}) => {
  return (
    <View style={[styles.pageContainer, {height, width}]}>
      <StoryView story={item} />
    </View>
  );
}

  useEffect(() => {
    fetchData()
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
      onEndReached={onEndReached}
      pagingEnabled={true}
      onEndReachedThreshold={0.5}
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
