import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

const PAN_DURATION = 4000;

export function Background({ onAnimationDone }: { onAnimationDone: () => void }) {
  const translateX = useRef(new Animated.Value(-450)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: 0,
      duration: PAN_DURATION,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        onAnimationDone();
      }
    });
  }, [translateX, onAnimationDone]);

  return (
    <Animated.Image
      style={{ transform: [{ translateX }] }}
      source={require('../assets/images/profile-bg.jpg')}
    />
  );
}
