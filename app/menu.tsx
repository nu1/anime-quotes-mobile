import { Background } from '@/components/Background';
import { Character } from '@/components/Character';
import { useState } from 'react';
import { View, StyleSheet } from 'react-native';


export default function MenuScreen() {

  const [showCharacter, setShowCharacter] = useState(false);
  

  const onBgAnimationDone = () => {
    setShowCharacter(true);
  }

  return (
    <View style={styles.container}>
      <Background onAnimationDone={onBgAnimationDone}/>
      {showCharacter ? <Character /> : null}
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
