import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text } from "react-native";
import SpeechBubbleBg from '../assets/svg/speech-bubble';

export function SpeechBubble({ text }: { text: string }) {
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(opacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [opacity]);

    return (
        <Animated.View style={[styles.container, { opacity }]}>
            <SpeechBubbleBg width={200} height={100} />
            <Text style={styles.text}>{text}</Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: '35%',
        left: '20%',
        width: '80%',
        height: '50%',
    },
    text: {
        position: 'absolute',
        color: 'black',
        fontSize: 20,
        left: '25%',
        top: '5%'
    }
});
