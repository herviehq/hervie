import { useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import ProductBottomSheet from '../../components/home/productBottomSheet';
import HervieCamera from '../../components/home/hervieCamera';
import TopFloatingBanner from '../../components/home/topFloatingBanner';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import { BarCodeScanningResult, Camera } from 'expo-camera';
import { validateBarcode } from '../../utils/barcodeUtils';

type BarCodeScan = (scanningResult: BarCodeScanningResult) => void;

const Home = () => {
  const [camera, setCamera] = useState<Camera | null>(null);
  const [scannedCode, setScannedCode] = useState<string | null>(null);

  const onBarCodeScanned: BarCodeScan = (e) => {
    if (validateBarcode(e.data)) {
      setScannedCode(e.data);
      camera && camera.pausePreview();
    }
  };

  const onBottomSheetClosed = () => {
    setScannedCode(null);
    camera && camera.resumePreview();
  };

  return (
    <>
      <StatusBar style='light' translucent={true} hidden={false} />
      <View style={styles.container}>
        <TopFloatingBanner showHelp={scannedCode === null} />
        <HervieCamera
          onBarCodeScanned={onBarCodeScanned}
          setCamera={setCamera}
        ></HervieCamera>

        {scannedCode && (
          <ProductBottomSheet
            scannedCode={scannedCode}
            close={onBottomSheetClosed}
          ></ProductBottomSheet>
        )}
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
  logo: {
    height: 30,
    resizeMode: 'contain',
  },
});

export default Home;
