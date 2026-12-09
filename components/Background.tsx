import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

const PAN_DURATION = 4000;

export function Background({
  onAnimationDone,
  skipAnimation = false,
}: {
  onAnimationDone: () => void;
  skipAnimation?: boolean;
}) {
  const translateX = useRef(new Animated.Value(skipAnimation ? 0 : -450)).current;
  const onAnimationDoneRef = useRef(onAnimationDone);
  onAnimationDoneRef.current = onAnimationDone;

  useEffect(() => {
    if (skipAnimation) {
      translateX.setValue(0);
      onAnimationDoneRef.current();
      return;
    }

    const animation = Animated.timing(translateX, {
      toValue: 0,
      duration: PAN_DURATION,
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished) {
        onAnimationDoneRef.current();
      }
    });

    return () => animation.stop();
  }, [skipAnimation, translateX]);

  return (
    <Animated.Image
      style={{ transform: [{ translateX }] }}
      source={require('../assets/images/profile-bg.jpg')}
    />
  );
}
