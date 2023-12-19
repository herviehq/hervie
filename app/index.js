import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Alert,
  useWindowDimensions,
} from 'react-native';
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

  const { height } = useWindowDimensions();
  const width = Math.round((height / 16) * 9);

  useEffect(() => {
    (async () => {
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');
    })();
  }, []);

  const onBarCodeRead = (e) => {
    Alert.alert('Escaneaste un código!!', 'El código es: ' + e.data);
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
      <Camera
        ref={(ref) => setCamera(ref)}
        style={{
          width: width,
          height: '100%',
        }}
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
  },
  titles: {
    position: 'absolute',
    // top: 20,
    paddingTop: 20,
    paddingBottom: 20,
    zIndex: 2,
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
