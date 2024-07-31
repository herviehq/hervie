import { View, Text, StyleSheet, Image } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

type Props = {
  scannedCode: string;
  productInfo: ProductInfo | null;
  matchedCrits: LegacyCrit[] | null;
};

const ProductInfo = ({ scannedCode, productInfo, matchedCrits }: Props) => {
  return (
    <Animated.View style={styles.main} entering={FadeIn.duration(200)}>
      <View style={styles.shortView}>
        <View style={styles.shortInfo}>
          {matchedCrits && matchedCrits.length === 0 && (
            <Text style={styles.titleOK}>¡Podés comerlo!</Text>
          )}
          {matchedCrits && matchedCrits.length !== 0 && (
            <Text style={styles.titleNotOK}>No podés comerlo.</Text>
          )}
          <View style={styles.content}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>
                {productInfo?.nombre_producto}
              </Text>
              <Text style={styles.productBrand}>
                {productInfo?.marca_producto}
              </Text>
            </View>
            <Image
              source={require('../../assets/no-image.png')}
              style={styles.productImage}
            ></Image>
          </View>
        </View>
        <View style={styles.separator}></View>
      </View>
      <Text style={styles.title}>Información adicional</Text>
      <View style={styles.prefsInfo}>
        <Text style={styles.prefsTitle}>Este producto contiene</Text>
        <View style={styles.prefsList}>
          {matchedCrits?.map((crit, index) => (
            <Text style={styles.prefName} key={index}>
              {crit.nombre_crit}.
            </Text>
          ))}
        </View>
      </View>
      <Text style={styles.swipeUpText}>
        Deslizá hacia abajo para volver a la cámara.
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  titleOK: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    marginVertical: 4,
    backgroundColor: '#60e7b2',
    width: '100%',
    paddingVertical: 10,
    textAlign: 'center',
    borderRadius: 10,
  },
  titleNotOK: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    marginVertical: 4,
    backgroundColor: '#fa7a7a',
    width: '100%',
    paddingVertical: 10,
    textAlign: 'center',
    borderRadius: 10,
  },
  main: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 40,
    height: '100%',
  },
  shortInfo: {
    width: '100%',
  },
  shortView: {
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
    height: '25%',
  },
  content: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    marginTop: 4,
    paddingHorizontal: 20,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  },
  productImage: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  separator: {
    backgroundColor: '#d9d9d9',
    width: '100%',
    height: 1,
    borderRadius: 999,
    marginVertical: 4,
  },
  title: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    marginVertical: 4,
    width: '100%',
    paddingVertical: 10,
    textAlign: 'center',
    borderRadius: 10,
  },
  prefsInfo: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  prefsList: {},
  prefsTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    borderRadius: 10,
  },
  prefName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#fa7a7a',
    paddingVertical: 6,
    paddingHorizontal: 10,
    textAlign: 'center',
    borderRadius: 10,
    color: '#fa7a7a',
  },
  swipeUpText: {
    position: 'absolute',
    bottom: 10,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    paddingTop: 8,
    marginBottom: 12,
  },
});

export default ProductInfo;
