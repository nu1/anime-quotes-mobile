import {MotiImage} from 'moti'

const PAN_DURATION = 4000;

export function Background({onAnimationDone}: {onAnimationDone: () => void}) {
    return (
        <MotiImage onDidAnimate={(props => onAnimationDone())}   transition={{
            type: 'timing',
            duration: PAN_DURATION,
          }} from={{translateX: -450}} animate={{translateX: 0}} source={require('../assets/images/profile-bg.jpg')} />
    )
}