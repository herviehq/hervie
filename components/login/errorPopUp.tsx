import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

const ErrorPopUp = () => {
  return (
    <Animated.View
      style={styles.errorPopUp}
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(200)}
    >
      <Text style={styles.errorTitle}>Ocurrió un error.</Text>
      <Text style={styles.errorSubtitle}>
        Verificá los datos ingresados e intentá nuevamente.
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  errorPopUp: {
    position: 'absolute',
    bottom: 20,
    width: '80%',
    backgroundColor: '#1e1e1e',
    padding: 10,
    borderRadius: 10,
    borderColor: '#ffffff',
    borderWidth: 1,
  },
  errorTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 4,
    textAlign: 'center',
  },
  errorSubtitle: {
    fontFamily: 'Inter_300Light',
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 4,
    textAlign: 'center',
  },
});

export default ErrorPopUp;
