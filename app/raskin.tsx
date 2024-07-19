import { View, StyleSheet, Text } from "react-native";

export  default  function  RaskinScreen() {
  return (
    <View style={styles.container}>
      <Text>Raskin Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      height: '100%',
      backgroundColor: 'yellow',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
  