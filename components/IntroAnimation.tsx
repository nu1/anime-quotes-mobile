import { Image, StyleSheet, View, useWindowDimensions } from "react-native";

export function IntroAnimation({onAnimationDone}: {onAnimationDone: () => void}) {

    const {width, height} = useWindowDimensions();

    setTimeout(() => {
        onAnimationDone();
    }, 5000)

    return(
        <View style={styles.container}>
            <Image style={[styles.image, {width, height}]} source={require('../assets/images/splash.gif')} />
        </View>
    )

}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'black'
    },
    image:{
        resizeMode:'cover'
    }
});