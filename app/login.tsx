import { router } from 'expo-router';
import { useUser } from '../hooks/useUser';
import { useAuth } from '../hooks/useAuth';
import {
  Dimensions,
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
} from 'react-native';
import { TextInput, LoginButton } from '../components/ui-elements';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

const LOGIN_STATES = {
  INIT: 0,
  LOADING: 1,
  ERROR: 2,
};

const Login = () => {
  const { signInWithPassword } = useAuth();
  const { userInfo } = useUser();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [loginState, setLoginState] = useState(LOGIN_STATES.INIT);

  const handleLogin = async () => {
    setLoginState(LOGIN_STATES.LOADING);
    const signIn = await signInWithPassword(email, pass);
    if (signIn && !signIn.error) {
      if (userInfo?.nombre !== null && userInfo?.id_condicion !== null) {
        router.replace('/home');
      } else {
        router.replace('/getStarted');
      }
    } else {
      setLoginState(LOGIN_STATES.ERROR);
      setTimeout(() => {
        setLoginState(LOGIN_STATES.INIT);
      }, 2000);
    }
  };

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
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
              placeholder='Email'
              inputMode='email'
              onChangeText={(newEmail) => setEmail(newEmail)}
              editable={loginState !== LOGIN_STATES.LOADING}
            ></TextInput>
            <TextInput
              inputMode='numeric'
              placeholder='Código de prueba'
              onChangeText={(newPass) => setPass(newPass)}
              editable={loginState !== LOGIN_STATES.LOADING}
            ></TextInput>
            <LoginButton
              onPress={handleLogin}
              value='Ingresar'
              loading={loginState === LOGIN_STATES.LOADING}
            />
          </View>
        </View>

        {loginState === LOGIN_STATES.ERROR && (
          <View style={styles.errorPopUp}>
            <Text style={styles.errorTitle}>Ocurrió un error.</Text>
            <Text style={styles.errorSubtitle}>
              Verificá los datos ingresados e intentá nuevamente.
            </Text>
          </View>
        )}
      </ImageBackground>
    </>
  );
};

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: Dimensions.get('screen').height,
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

export default Login;
