import { View, Text, StyleSheet } from "react-native";

const bgColors = ['#7236f5', '#f57236', '#36f573', '#f536f5', '#f5f536', '#36f5f5', '#f57336', '#f5f5f5'];

export  function ComicTextPanel({text, showMoreText}: {text: string, showMoreText?: boolean}) {
    return (
        <View style={[styles.container, showMoreText ? styles.moreText : styles.lessText]}>
        <Text style={styles.text}>{text}</Text>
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
        borderRadius: 10,
        borderColor:'white',
        borderWidth: 1,
    },
    text:{
        fontFamily: 'ComicNeue',
        fontSize: 20,
        shadowColor: 'black',
        shadowOpacity: 0.3,
        shadowOffset: {width: 1, height: 1},
        color: 'white',
    },
    moreText:{
        maxHeight: 500,
        backgroundColor: bgColors[1],
    },
    lessText:{
        maxHeight: 300,
        backgroundColor: bgColors[3],
    }
});