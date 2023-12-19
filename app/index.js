import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, Alert } from 'react-native';
import { StatusBar } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

export default function Index() {
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const [camera, setCamera] = useState(null);

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');
    })();
  }, []);

  const onBarCodeRead = (e) => {
    Alert.alert('Barcode value is' + e.data, 'Barcode type is' + e.type);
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
          source={require('../assets/imagotipo_white.png')}
        />
        <Text style={styles.title}>
          Acercá el código de barras del producto a la cámara del teléfono.
        </Text>
      </View>
      <View style={styles.stage}></View>
      <Camera
        ref={(ref) => setCamera(ref)}
        style={styles.camera}
        type={CameraType.back}
        ratio='16:9'
        onBarCodeScanned={onBarCodeRead}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222227',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: StatusBar.currentHeight,
  },
  titles: {
    position: 'relative',
    paddingTop: 20,
    paddingBottom: 20,
    zIndex: 2,
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#222227',
  },
  title: {
    fontFamily: 'Inter_300Light',
    fontSize: 18,
    color: '#fff',
    marginHorizontal: 20,
    width: '75%',
    textAlign: 'center',
    paddingTop: 10,
  },
  logo: {
    height: 30,
    resizeMode: 'contain',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
});
