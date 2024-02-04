import { View, Text, StyleSheet } from 'react-native';

const ProductNotFound = () => {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Ups...</Text>
      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Este producto aún no se encuentra en Hervie.
        </Text>
        <Text style={styles.info}>
          No te preocupes, agregamos nuevos artículos todos los dias.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    marginVertical: 4,
    backgroundColor: '#d9d9d9',
    width: '100%',
    paddingVertical: 10,
    textAlign: 'center',
    borderRadius: 10,
  },
  main: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 40,
  },
  content: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    paddingHorizontal: 30,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    textAlign: 'center',
  },
  info: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ProductNotFound;
