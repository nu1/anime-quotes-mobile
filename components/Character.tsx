import { useEffect, useRef, useState } from "react";
import { Animated, Image, Pressable, StyleSheet } from "react-native";
import { SpeechBubble } from "./SpeechBubble";

export function Character() {
    const [showSpeech, setShowSpeech] = useState(false);
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(opacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }).start();
    }, [opacity]);

    return (
        <Animated.View style={[styles.container, { opacity }]}>
            <Pressable
                style={styles.pressable}
                onPressIn={() => setShowSpeech(true)}
                onPressOut={() => setShowSpeech(false)}
            >
                <Image style={styles.image} source={require('../assets/images/profile.png')} />
                {showSpeech ? <SpeechBubble text={"Hello"} /> : null}
            </Pressable>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    pressable: {
        width: '100%',
        height: '100%',
    },
    image: {
        left: '-20%',
        top: '45%',
        width: '80%',
        height: '90%',
        resizeMode: 'contain'
    }
});
