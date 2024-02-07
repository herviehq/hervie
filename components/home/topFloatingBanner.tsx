import { View, Text, StyleSheet } from 'react-native';
import Constants from 'expo-constants';
import Animated, { SlideInUp } from 'react-native-reanimated';

const TopFloatingBanner = () => {
  return (
    <Animated.View style={styles.titles} entering={SlideInUp.duration(1000)}>
      {/* <Image
            style={styles.logo}
            source={require('../assets/imagotipo.png')}
          /> */}
      <Text style={styles.title}>
        Acercá el código de barras del producto a la cámara del teléfono.
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  titles: {
    position: 'absolute',
    top: Constants.statusBarHeight + 20,
    paddingTop: 20,
    paddingBottom: 20,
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
    paddingTop: 0,
  },
});

export default TopFloatingBanner;
