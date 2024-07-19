import { View, Text, StyleSheet } from "react-native";

const bgColors = ['#7236f5', '#f57236', '#36f573', '#f536f5', '#f5f536', '#36f5f5', '#f57336', '#f5f5f5'];

export  function ComicTextPanel({text}: {text: string}) {
    return (
        <View style={[styles.container, {backgroundColor:bgColors[3]}]}>
        <Text style={styles.text}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        maxHeight: 300,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        minHeight: 70,
        shadowColor: 'black',
        shadowOpacity: 0.4,
        shadowOffset: {width:15, height: 15},
    },
    text:{
        fontFamily: 'ComicNeue',
        fontSize: 20,
        shadowColor: 'black',
        shadowOpacity: 0.3,
        shadowOffset: {width: 1, height: 1},
        color: 'white',
    }
});