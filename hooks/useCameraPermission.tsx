import { useEffect, useState } from 'react';
import { Camera } from 'expo-camera';

export const useCameraPermission = () => {
  const [hasCameraPermission, setHasCameraPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');
    })();
  }, []);

  return { hasCameraPermission };
};
