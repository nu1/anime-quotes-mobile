import { View, StyleSheet, Text, FlatList, Pressable, useWindowDimensions } from "react-native";
import { useEffect, useMemo, useRef, useState } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StoryView from "@/components/StoryView";
import { STORY_THEMES, shuffleThemes } from "@/constants/StoryThemes";
import { useDatabase, FetchTokenType, StoryType } from "@/hooks/useDatabase";


export default function RaskinScreen() {

  const [data, setData] = useState<StoryType[]>([]);
  const tokenRef = useRef<FetchTokenType>(null);

  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { fetchStories } = useDatabase();
  const themeOrder = useMemo(() => shuffleThemes(STORY_THEMES), []);

  const onEndReached = async () => {
    if (tokenRef.current) {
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


  const renderItem = ({ item, index }: { item: StoryType; index: number }) => {
    return (
      <View style={[styles.pageContainer, { height, width }]}>
        <StoryView story={item} theme={themeOrder[index % themeOrder.length]} />
      </View>
    );
  }

  useEffect(() => {
    fetchData()
  }, []);


  const close = () => {
    router.replace({ pathname: '/menu', params: { skipAnimation: 'true' } });
  }

  return (
    <View style={styles.container}>
      <Pressable
        onPress={close}
        accessibilityRole="button"
        accessibilityLabel="Back to menu"
        style={({ pressed }) => [
          styles.backButton,
          { top: insets.top + 12, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <Ionicons name="arrow-back" size={20} color="#fff" />
        <Text style={styles.backText}>Back</Text>
      </Pressable>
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
    height: '100%',
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageContainer: {
    justifyContent: 'center',
    backgroundColor: '#0F172A',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
