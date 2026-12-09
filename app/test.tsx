import { ComicImagePanel } from "@/components/ComicImagePanel";
import { ComicTextPanel } from "@/components/ComicTextPanel";
import { router } from "expo-router";
import { View, StyleSheet, Text, Button } from "react-native";

export default function TestScreen() {
    return (
        <View style={styles.container}>
                  <View style={{width:'90%'}}>
        <ComicTextPanel text="The words of your past are fundamentally unrelated to who you are now."/>
        </View>
        <View style={{height:20, width:'100%'}}/>
        <View style={{height:300, width:250}}>
        <ComicImagePanel image={{uri:"https://cdn.myanimelist.net/images/characters/2/400035.jpg"}}/>
        </View>
        <Button title="Close" onPress={() => router.replace('/menu')}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5FCFF',
    }
});