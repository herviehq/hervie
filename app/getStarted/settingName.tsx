import { View, Text, Image, StyleSheet } from 'react-native';
import { TextInput, MainButtonWithLoading } from '../../components/ui-elements';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import { useState } from 'react';
import { router } from 'expo-router';
import { useUser } from '../../hooks/useUser';
import ErrorPopUp from '../../components/login/errorPopUp';

const STATES = {
  INIT: 0,
  LOADING: 1,
  INPUT_ERROR: 2,
  UPDATE_ERROR: 3,
};

const SettingName = () => {
  const [name, setName] = useState('');
  const [state, setState] = useState(STATES.INIT);
  const { updateUserName } = useUser();

  const handleSubmitName = async () => {
    if (name.length === 0) {
      setState(STATES.INPUT_ERROR);
      return setTimeout(() => {
        setState(STATES.INIT);
      }, 2000);
    }

    setState(STATES.LOADING);
    const update = await updateUserName(name.trim());

    if (update && !update.error) {
      router.push('/getStarted/settingPrefs');
    } else {
      setState(STATES.UPDATE_ERROR);
      return setTimeout(() => {
        setState(STATES.INIT);
      }, 2000);
    }
  };

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}>
        <View style={styles.header}>
          <Image
            style={styles.logo}
            source={require('../../assets/imagotipo.png')}
          />
        </View>
        <View style={styles.main}>
          <Text style={styles.title}>Empecemos.</Text>
          <Text style={styles.subtitle}>¿Cómo te llamás?</Text>
          <TextInput
            placeholder='Tu nombre'
            inputMode='text'
            onChangeText={(newName) => setName(newName)}
          ></TextInput>

          <MainButtonWithLoading
            onPress={handleSubmitName}
            value='Continuar'
            loading={state === STATES.LOADING}
          />
        </View>

        {state === STATES.INPUT_ERROR && (
          <ErrorPopUp
            title='Ocurrió un error.'
            subtitle='El nombre no puede quedar vacío.'
          />
        )}

        {state === STATES.UPDATE_ERROR && (
          <ErrorPopUp
            title='Ocurrió un error.'
            subtitle='Verificá la conexión e intentá de nuevo.'
          />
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
    paddingTop: Constants.statusBarHeight,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    zIndex: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#dfdfdf',
  },
  logo: {
    height: 30,
    resizeMode: 'contain',
  },
  main: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    paddingVertical: 20,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    marginBottom: 10,
  },
});

export default SettingName;
