import { View, Text, StyleSheet, Image, ImageSourcePropType } from "react-native";

const bgColors = ['#7236f5', '#f57236', '#36f573', '#f536f5', '#f5f536', '#36f5f5', '#f57336', '#f5f5f5'];

export  function ComicImagePanel({image}: {image: ImageSourcePropType}) {
    return (
        <View style={[styles.container, {backgroundColor:bgColors[5]}]}>
        <Image source={image} style={styles.image} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        minHeight: 70,
        shadowColor: 'black',
        shadowOpacity: 0.4,
        shadowOffset: {width:15, height: 15},
    },
    image:{
        shadowColor: 'black',
        shadowOpacity: 0.3,
        width:'100%',
        height:'100%',
        shadowOffset: {width: 1, height: 1},
    }
});