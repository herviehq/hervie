import { View, Text, StyleSheet } from 'react-native';

export default ProductFullInfo = ({ scannedCode }) => {
  return (
    <View style={styles.main}>
      <Text style={styles.scannedText}>Escaneaste un código! 🎉🎉</Text>
      <Text style={styles.scannedText}>El código es: {scannedCode}</Text>
      <Text style={styles.scannedText}>Expanded!!!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  scannedText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    marginVertical: 4,
  },
  main: {
    alignItems: 'center',
  },
});
