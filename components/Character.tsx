import { MotiImage, MotiView } from "moti";
import { Image, View, StyleSheet } from "react-native";
import { SpeechBubble } from "./SpeechBubble";
import { useState } from "react";
import { MotiPressable } from "moti/interactions";

export function Character() {

    const [showSpeech, setShowSpeech] = useState(false);

    return(
        <MotiView transition={{type:'spring', duration:1000}} from={{opacity:0}} animate={{opacity:1}}  style={styles.container}>
            <MotiPressable onPressIn={() => setShowSpeech(true)} onPressOut={() => setShowSpeech(false)}>
            <MotiImage style={styles.image} source={require('../assets/images/profile.png')} />
            {showSpeech ? <SpeechBubble text={"Hello"}/> : null}
            </MotiPressable>
        </MotiView>
    )

}

const styles = StyleSheet.create({
    container:{
        position:'absolute',
        width:'100%',
        height:'100%',
    },
    image:{
        left:'-20%',
        top: '45%',
        width:'80%',
        height:'90%',
        resizeMode:'contain'
    }
});