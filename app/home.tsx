import { useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import ProductBottomSheet from '../components/home/productBottomSheet';
import HervieCamera from '../components/home/hervieCamera';
import { StatusBar } from 'expo-status-bar';
import { BarCodeScanningResult, Camera } from 'expo-camera';

type BarCodeScan = (scanningResult: BarCodeScanningResult) => void;

const Home = () => {
  const [camera, setCamera] = useState<Camera | null>(null);
  const [scannedCode, setScannedCode] = useState<string | null>(null);

  const onBarCodeScanned: BarCodeScan = (e) => {
    setScannedCode(e.data);
    camera && camera.pausePreview();
  };

  const onBottomSheetClosed = () => {
    setScannedCode(null);
    camera && camera.resumePreview();
  };

  return (
    <>
      <StatusBar style='dark' translucent={false} hidden={false} />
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
        <HervieCamera
          onBarCodeScanned={onBarCodeScanned}
          setCamera={setCamera}
        ></HervieCamera>

        {/* {scannedCode && (
          <ProductBottomSheet
            scannedCode={scannedCode}
            close={onBottomSheetClosed}
          ></ProductBottomSheet>
        )} */}
        <ProductBottomSheet
          scannedCode={'1123456123456'}
          close={onBottomSheetClosed}
        ></ProductBottomSheet>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  titles: {
    position: 'absolute',
    paddingTop: 20,
    paddingBottom: 20,
    zIndex: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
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

export default Home;
