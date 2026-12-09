import { View, StyleSheet, Text, Image, FlatList, ActivityIndicator, Button, useWindowDimensions } from "react-native";
import { useEffect, useRef, useState } from "react";
import { router } from "expo-router";
import StoryView from "@/components/StoryView";
import { useDatabase, FetchTokenType, StoryType } from "@/hooks/useDatabase";


export default function RaskinScreen() {

  const [data, setData] = useState<StoryType[]>([]);
  const tokenRef = useRef<FetchTokenType>(null);

  const {width, height} = useWindowDimensions();
  const {fetchStories} = useDatabase();

const onEndReached = async () => {
  if(tokenRef.current){
    fetchData();
  }
}

const fetchData = async () => {
  const res = await fetchStories(tokenRef.current);
  console.log(res?.stories.length, res?.token);
  const token = res?.token;
  const stories = res?.stories ?? [];
  tokenRef.current = token;
  setData([...data, ...stories]);

}


const renderItem = ({ item } : {item: StoryType}) => {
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
   router.replace('/menu');
  }

  return (
    <View style={styles.container}>
      <FlatList
      keyExtractor={(item, index) => (item as any).storyId ?? (item as any)._id ?? (item as any).id ?? String(index)}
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
