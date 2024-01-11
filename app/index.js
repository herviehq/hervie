import { router } from 'expo-router';
import { useUser } from '../hooks/useUser';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  Dimensions,
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TextInput,
  Pressable,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default Index = () => {
  const { userData } = useUser();

  if (userData.isLogged) {
    router.replace('/home');
  }

  let [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}>
        <ImageBackground
          source={require('../assets/wall-green.png')}
          resizeMode='cover'
          style={styles.bgImage}
        >
          <View style={styles.main}>
            <View style={styles.header}>
              <Image
                source={require('../assets/imagotipo.png')}
                style={styles.logo}
              ></Image>
            </View>
            <View style={styles.form}>
              <Text style={styles.title}>
                Ingresá tu email{'\n'}y el código de prueba.
              </Text>
              <Text style={styles.subtitle}>
                Sólo podrás usarlo en un dispositivo.
              </Text>
              <TextInput
                style={styles.input}
                placeholder='Email'
                inputMode='email'
              ></TextInput>
              <TextInput
                style={styles.input}
                placeholder='Código de prueba'
              ></TextInput>
              <Pressable
                style={styles.submitBtn}
                onPress={() => {
                  router.replace('/home');
                }}
              >
                <Text style={styles.submitText}>Ingresar</Text>
              </Pressable>
            </View>
          </View>
        </ImageBackground>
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
  bgImage: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  main: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ffffff',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#1e1e1e',
    width: '100%',
    borderTopStartRadius: 10,
    borderTopEndRadius: 10,
    paddingVertical: 16,
  },
  logo: {
    width: 'auto',
    height: 24,
    resizeMode: 'contain',
  },
  form: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginVertical: 20,
  },
  title: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_300Light',
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#d9d9d9',
    marginBottom: 20,
  },
  submitBtn: {
    backgroundColor: '#60e7b2',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    elevation: 2,
  },
  submitText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },
});
