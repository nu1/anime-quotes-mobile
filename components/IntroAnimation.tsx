import { useEffect } from "react";
import { Image, StyleSheet, View, useWindowDimensions } from "react-native";

const ANIM_DURATION = 5000;

export function IntroAnimation({ onAnimationDone }: { onAnimationDone: () => void }) {
    const { width, height } = useWindowDimensions();

    useEffect(() => {
        const timer = setTimeout(() => {
            onAnimationDone();
        }, ANIM_DURATION);
        return () => clearTimeout(timer);
    }, [onAnimationDone]);

    return (
        <View style={styles.container}>
            <Image style={[styles.image, { width, height }]} source={require('../assets/images/splash.gif')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black'
    },
    image: {
        resizeMode: 'cover'
    }
});
