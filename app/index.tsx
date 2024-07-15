import { IntroAnimation } from '@/components/IntroAnimation';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useEffect } from 'react';

export default function HomeScreen() {

const onAnimationDone = () => {
    router.replace('/details');
}

  return (
    <View style={styles.container}>
        <IntroAnimation onAnimationDone={onAnimationDone}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
