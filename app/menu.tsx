import { Background } from '@/components/Background';
import { Character } from '@/components/Character';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { AwesomeButton } from '@/components/AwesomeButton';


function MenuButtons({onExplorePressed, onCreatePressed, onTestPressed}: {onExplorePressed: () => void, onCreatePressed: () => void, onTestPressed: () => void}) {
  return (
    <View style={styles.menuButtons}>
        <AwesomeButton onPress={onExplorePressed} variant="primary" style={styles.button}>Explore</AwesomeButton>
        <View style={{flexDirection:'row', justifyContent:'space-between'}}>
        <AwesomeButton onPress={onCreatePressed} variant="default">Create</AwesomeButton>
        <AwesomeButton onPress={onTestPressed} variant="default">Test</AwesomeButton>
        </View>
    </View>
  );
}


export default function MenuScreen() {
  const params = useLocalSearchParams<{ skipAnimation?: string }>();
  const skipAnimation = params.skipAnimation === 'true';
  const [showCharacter, setShowCharacter] = useState(skipAnimation);

  const onBgAnimationDone = useCallback(() => {
    setShowCharacter(true);
  }, []);

  const onExplorePressed = () => {
    router.replace('/raskin');
  }

  const onCreatePressed = () => {
    router.replace('/create');
  }

  const onTestPressed = () => {
    router.replace('/test');
  }

  return (
    <View style={styles.container}>
      <Background onAnimationDone={onBgAnimationDone} skipAnimation={skipAnimation}/>
      {showCharacter ? <Character /> : null}
      {showCharacter ? <MenuButtons onExplorePressed={onExplorePressed} onCreatePressed={onCreatePressed} onTestPressed={onTestPressed}/> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButtons:{
    position: 'absolute',
    right: '5%',
    bottom: '20%',
    height: 200,
    width: 200,
  },
  button: {
    marginBottom: 16,
  },
});
