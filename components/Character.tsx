import { Image, View, StyleSheet } from "react-native";

export function Character() {

    return(
        <View style={styles.container}>
            <Image style={styles.image} source={require('../assets/images/profile.png')} />
        </View>
    )

}

const styles = StyleSheet.create({
    container:{
        flex:1,
        width:'100%',
        height:'100%',
        justifyContent:'center',
        alignItems:'center'
    },
    image:{
        width:'80%',
        height:'70%',
        resizeMode:'contain'
    }
});