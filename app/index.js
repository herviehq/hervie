import { Redirect } from 'expo-router';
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
} from 'react-native';
import { TextInput, MainButton } from '../components/ui-elements';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { login } from '../data/user';
import DevTools from '../components/devTools';
import { IS_DEVELOPMENT } from '@env';

export default Index = () => {
  const { userData, setIsLogged } = useUser();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [loginError, setLoginError] = useState(false);

  const handleLogin = () => {
    const loginSuccess = login(email, pass);
    if (loginSuccess) {
      setIsLogged(true);
    } else {
      setLoginError(true);
    }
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
                onChangeText={(newEmail) => setEmail(newEmail)}
              ></TextInput>
              <TextInput
                style={styles.input}
                placeholder='Código de prueba'
                onChangeText={(newPass) => setPass(newPass)}
              ></TextInput>
              <MainButton
                style={styles.submitBtn}
                onPress={handleLogin}
                value='Ingresar'
              />
            </View>
          </View>

          {loginError && (
            <View style={styles.errorPopUp}>
              <Text style={styles.errorTitle}>Ocurrió un error.</Text>
              <Text style={styles.errorSubtitle}>
                Verificá los datos ingresados e intentá nuevamente.
              </Text>
            </View>
          )}
        </ImageBackground>

        {IS_DEVELOPMENT == 1 && <DevTools></DevTools>}
      </View>

      {userData.isLogged && userData.firstTime && (
        <Redirect href='/getStarted' />
      )}
      {userData.isLogged && !userData.firstTime && <Redirect href='/home' />}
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
  errorPopUp: {
    position: 'absolute',
    bottom: 20,
    width: '80%',
    backgroundColor: '#1e1e1e',
    padding: 10,
    borderRadius: 10,
    borderColor: '#ffffff',
    borderWidth: 1,
  },
  errorTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 4,
    textAlign: 'center',
  },
  errorSubtitle: {
    fontFamily: 'Inter_300Light',
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 4,
    textAlign: 'center',
  },
});
