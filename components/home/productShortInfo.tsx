import { View, Text, StyleSheet, Image } from 'react-native';

type Props = {
  scannedCode: string;
};

const ProductShortInfo = ({ scannedCode }: Props) => {
  return (
    <View style={styles.main}>
      <Text style={styles.titleOK}>Podés comerlo!</Text>
      <View style={styles.content}>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>Saladix Jamón</Text>
          <Text style={styles.productBrand}>Arcor</Text>
        </View>
        <Image
          source={require('../../assets/no-image.png')}
          style={styles.productImage}
        ></Image>
      </View>
      <Text style={styles.swipeUpText}>
        Deslizá hacia arriba para ver más detalles
      </Text>
    </View>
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
  swipeUpText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    paddingTop: 16,
  },
});

export default ProductShortInfo;
