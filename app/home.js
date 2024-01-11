import { useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import ProductBottomSheet from '../components/productBottomSheet';
import HervieCamera from '../components/hervieCamera';
import DevTools from '../components/devTools';
import { IS_DEVELOPMENT } from '@env';

export default function Home() {
  const [camera, setCamera] = useState(null);
  const [scannedCode, setScannedCode] = useState(null);

  const onBarCodeRead = (e) => {
    setScannedCode(e.data);
    camera.pausePreview();
  };

  const onBottomSheetClosed = () => {
    setScannedCode(null);
    camera.resumePreview();
  };

  let [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.titles}>
        <Image
          style={styles.logo}
          source={require('../assets/imagotipo.png')}
        />
        <Text style={styles.title}>
          Acercá el código de barras del producto a la cámara del teléfono.
        </Text>
      </View>
      <View style={styles.stage}></View>
      <HervieCamera
        onBarCodeScanned={onBarCodeRead}
        setCamera={setCamera}
      ></HervieCamera>

      {IS_DEVELOPMENT == 1 && <DevTools></DevTools>}

      {scannedCode && (
        <ProductBottomSheet
          style={styles.bottomSheet}
          scannedCode={scannedCode}
          close={onBottomSheetClosed}
        ></ProductBottomSheet>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222227',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  titles: {
    position: 'absolute',
    // top: 20,
    paddingTop: 20,
    paddingBottom: 20,
    zIndex: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    // borderRadius: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontFamily: 'Inter_300Light',
    fontSize: 18,
    color: '#000',
    marginHorizontal: 20,
    width: '75%',
    textAlign: 'center',
    paddingTop: 10,
  },
  logo: {
    height: 30,
    resizeMode: 'contain',
  },
});
