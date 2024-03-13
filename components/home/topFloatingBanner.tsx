import { View, Text, StyleSheet, Image } from 'react-native';
import Constants from 'expo-constants';
import Animated, {
  useSharedValue,
  SlideInUp,
  useAnimatedStyle,
  withTiming,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';

type Props = {
  showHelp: boolean;
};

const TopFloatingBanner = ({ showHelp }: Props) => {
  const paddingVertical = useSharedValue(20);

  if (showHelp) {
    paddingVertical.value = 20;
  } else {
    paddingVertical.value = 6;
  }

  const animatedStyles = useAnimatedStyle(() => {
    return {
      paddingVertical: withTiming(paddingVertical.value, { duration: 100 }),
    };
  });

  return (
    <Animated.View
      style={[styles.titles, animatedStyles]}
      entering={SlideInUp.duration(1000)}
    >
      {showHelp ? (
        <Text style={styles.title}>
          Acercá el código de barras del producto a la cámara del teléfono.
        </Text>
      ) : (
        <Image
          source={require('../../assets/logo_black.png')}
          style={styles.logo}
        ></Image>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  titles: {
    position: 'absolute',
    top: Constants.statusBarHeight + 20,
    zIndex: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  title: {
    fontFamily: 'Inter_300Light',
    fontSize: 18,
    color: '#000',
    marginHorizontal: 20,
    width: '90%',
    textAlign: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
});

export default TopFloatingBanner;
