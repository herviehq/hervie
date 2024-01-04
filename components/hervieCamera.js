import { useState, useEffect } from 'react';
import { Camera, CameraType } from 'expo-camera';
import { useWindowDimensions } from 'react-native';

export default HervieCamera = ({ onBarCodeScanned }) => {
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const [camera, setCamera] = useState(null);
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
    <Camera
      ref={(ref) => setCamera(ref)}
      style={{
        width: width,
        height: '100%',
      }}
      type={CameraType.back}
      ratio='16:9'
      onBarCodeScanned={handleScan}
    />
  );
};
