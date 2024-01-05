import { useState, useEffect } from 'react';
import { Camera, CameraType } from 'expo-camera';
import { View, Image, StyleSheet, useWindowDimensions } from 'react-native';

export default HervieCamera = ({ onBarCodeScanned, setCamera }) => {
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const { height } = useWindowDimensions();
  const width = Math.round((height / 16) * 9);

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');
    })();
  }, []);

  const handleScan = (e) => {
    onBarCodeScanned(e);
  };

  return (
    <View style={styles.cameraView}>
      <Image
        style={{
          width: width,
          height: '100%',
          position: 'absolute',
          zIndex: 0,
          opacity: 0.3,
        }}
        source={require('../assets/camera-stage.png')}
      />
      <Camera
        ref={(ref) => setCamera(ref)}
        style={{
          width: width,
          height: '100%',
          zIndex: -1,
        }}
        type={CameraType.back}
        ratio='16:9'
        onBarCodeScanned={handleScan}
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
