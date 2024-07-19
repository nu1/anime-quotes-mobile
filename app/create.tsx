import { View, StyleSheet, Text } from "react-native";

export  default  function  CreateScreen() {
  return (
    <View style={styles.container}>
      <Text>Create Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      height: '100%',
      backgroundColor: 'blue',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
  