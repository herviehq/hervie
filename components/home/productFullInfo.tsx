import { View, Text, StyleSheet, Image } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

type Props = {
  scannedCode: string;
  productInfo: ProductInfo | null;
  matchedCrits: Crit[] | null;
};

const ProductFullInfo = ({ scannedCode, productInfo, matchedCrits }: Props) => {
  return (
    <Animated.View style={styles.main} entering={FadeIn.duration(200)}>
      <Text style={styles.title}>Detalles del producto</Text>
      <View style={styles.content}>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{productInfo?.nombre_producto}</Text>
          <Text style={styles.productBrand}>{productInfo?.marca_producto}</Text>
          {matchedCrits && matchedCrits.length === 0 && (
            <Text style={styles.chipOK}>¡Podés comerlo!</Text>
          )}
          {matchedCrits && matchedCrits.length !== 0 && (
            <Text style={styles.chipNotOK}>No podés comerlo</Text>
          )}
        </View>
        <Image
          source={require('../../assets/no-image.png')}
          style={styles.productImage}
        ></Image>
      </View>

      <Text style={styles.title}>Cómo va con tus preferencias</Text>
      <View style={styles.prefsInfo}>
        {matchedCrits?.map((crit, index) => (
          <Text style={styles.prefTitle} key={index}>
            Contiene {crit.nombre_crit.toLowerCase()}.
          </Text>
        ))}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    width: '100%',
    paddingVertical: 10,
    textAlign: 'center',
    borderRadius: 10,
  },
  chipOK: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    marginVertical: 4,
    backgroundColor: '#60e7b2',
    width: '100%',
    paddingVertical: 10,
    textAlign: 'center',
    borderRadius: 10,
  },
  chipNotOK: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    // marginVertical: 4,
    backgroundColor: '#fa7a7a',
    width: '100%',
    padding: 6,
    textAlign: 'center',
    borderRadius: 99,
  },
  main: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 40,
  },
  content: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productInfo: {
    height: '100%',
    justifyContent: 'flex-start',
  },
  productName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },
  productBrand: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    marginBottom: 20,
  },
  productImage: {
    width: 100,
    height: '100%',
    resizeMode: 'contain',
  },
  prefsInfo: {
    width: '100%',
  },
  prefTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#fa7a7a',
    paddingVertical: 6,
    textAlign: 'center',
    borderRadius: 10,
  },
  swipeUpText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    paddingTop: 8,
  },
});

export default ProductFullInfo;
