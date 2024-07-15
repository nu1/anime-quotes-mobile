import { MotiView, Text, View } from "moti";
import { StyleSheet } from "react-native";
import SpeechBubbleBg from '../assets/svg/speech-bubble';

export function SpeechBubble({text}: {text:string}) {
    return (
    <MotiView from={{opacity:0}} animate={{opacity:1}} exit={{scale:0}}style={styles.container}>
        <SpeechBubbleBg width={200} height={100} />
        <Text style={styles.text}>{text}</Text>
    </MotiView>
    )
}


const styles = StyleSheet.create({
    container:{
        position:'absolute',
        top: '35%',
        left:'20%',
        width:'80%',
        height:'50%',
    },
    text:{
        position:'absolute',
        color:'black',
        fontSize:20,
        left:'25%',
        top:'5%'
    }
});