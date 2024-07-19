import { ActivityIndicatorComponent, StyleSheet, TouchableOpacity, View } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { Suspense, useState } from 'react';
import { ComicImagePanel } from "./ComicImagePanel";
import { ComicTextPanel } from "./ComicTextPanel";
import { ThemedButton } from "react-native-really-awesome-button";

const bgColors = ['#rgba(233,0,0,0.8)', 'rgba(0,189,0,0.8)', 'rgba(0,0,90,0.8)'];

export default function StoryView({story}: {story: any}) {
    // const randomColor = bgColors[Math.floor(Math.random() * bgColors.length)];
    const [showSynopsis, setShowSynopsis] = useState(false);
    return (
    <View style={styles.container}>
        <LinearGradient
        // Background Linear Gradient
        colors={[bgColors[0], 'yellow']}
        style={styles.background}
        />
          <ThemedButton onPress={() => {}} name="bruce" type="secondary" style={styles.button}>{story.title}</ThemedButton>
        {!showSynopsis ?
            <View style={styles.image}>
                <ComicImagePanel image={{uri:story.characterThumbnailUrl}}/>
             </View>
        : null}
        <View style={styles.space} />
        <TouchableOpacity onPress={() => setShowSynopsis(!showSynopsis)}>
        <View style={styles.text}>
            <ComicTextPanel showMoreText={showSynopsis} text={showSynopsis ? story.synopsis : story.quote}/>
        </View>
        </TouchableOpacity>
    </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        height:'100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    image:{
        height: 300,
        width: 250,
    },
    text:{
        width: '90%',
    },
    space:{
        height: 20,
    },
    button: {
        marginBottom: 16,
    },
});