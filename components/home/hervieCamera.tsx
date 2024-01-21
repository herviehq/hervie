import { BarCodeScanningResult, Camera, CameraType } from 'expo-camera';
import { View, Image, StyleSheet, useWindowDimensions } from 'react-native';
import { useCameraPermission } from '../../hooks/useCameraPermission';

type Props = {
  onBarCodeScanned: (scanningResult: BarCodeScanningResult) => void;
  setCamera: (ref: Camera | null) => void;
};

const HervieCamera = ({ onBarCodeScanned, setCamera }: Props) => {
  const { hasCameraPermission } = useCameraPermission();
  const { height } = useWindowDimensions();
  const width = Math.round((height / 16) * 9);

  return (
    <View style={styles.cameraView}>
      <Image
        style={{
          width: width,
          height: '100%',
          position: 'absolute',
          zIndex: -1,
          opacity: 0.3,
        }}
        source={require('../../assets/camera-stage.png')}
      />
      <Camera
        ref={(ref) => setCamera(ref)}
        style={{
          width: width,
          height: '100%',
          zIndex: -2,
        }}
        type={CameraType.back}
        ratio='16:9'
        onBarCodeScanned={onBarCodeScanned}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cameraView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HervieCamera;
