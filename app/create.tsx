import { View, StyleSheet, Text, Button } from "react-native";
import { router } from "expo-router";
import { useDatabase } from "@/hooks/useDatabase";


export  default  function  CreateScreen() {

    const { createStory } = useDatabase();

    const onPressCreateStory = async() => {
        const res = await getQuote();
        const quote = res[0];
        const storyData = {
            title:quote.anime,
            character: quote.character,
            quote: quote.quote,
            synopsis: quote.synopsis,
            characterThumbnailUrl: quote.character_thumbnail_url,
            storyThumbnailUrl: quote.story_thumbnail_url
        }
        createStory(storyData);

    }

    const createStoryAll = async() => {
      // for (let i = 0; i < 50; i++) {
      //   onPressCreateStory();
      // }
    }

    const testApi = async() => {
      const url = 'https://anipapers.p.rapidapi.com/wallpapers/%7Bid%7D/';
      const options = {
        method: 'GET',
        headers: {
          'x-rapidapi-key': 'pvF06XeAebmshxzgRmA33YOoqXASp1HhcQAjsnBUpGBsuRkQfa',
          'x-rapidapi-host': 'anipapers.p.rapidapi.com'
        }
      };
      try {
        const response = await fetch(url, options);
        const result = await response.text();
        console.log(result);
      } catch (error) {
        console.error(error);
      }
    }


    const getImage = () => {
        fetch('https://pic.re/image', {method: "POST"})
          .then(response => response.json())
          .then(data => console.log(data))
      }
    
      const getQuote = async() => {
        const url = 'https://anime-quotes5.p.rapidapi.com/api.php?random=random';
        const options = {
          method: 'GET',
          headers: {
            'x-rapidapi-key': 'pvF06XeAebmshxzgRmA33YOoqXASp1HhcQAjsnBUpGBsuRkQfa',
            'x-rapidapi-host': 'anime-quotes5.p.rapidapi.com'
          }
        };
        
        try {
          const response = await fetch(url, options);
          const result = await response.json();
          return result;
        } catch (error) {
          console.error(error);
        }
      }

      const navigateToMenu = () => {
        router.replace('menu');
      }


  return (
    <View style={styles.container}>
      <Button title="Create Story 1" onPress={onPressCreateStory} />
      <Button title="Create Story All" onPress={createStoryAll} />
      <Button title="Go Back" onPress={navigateToMenu} />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      height: '100%',
      backgroundColor: 'blue',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
  