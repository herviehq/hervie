import { View, Text, Image, StyleSheet } from 'react-native';
import {
  MainButtonWithLoading,
  SwitchOption,
} from '../../components/ui-elements';
import ErrorPopUp from '../../components/login/errorPopUp';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import { useState } from 'react';
import { router } from 'expo-router';
import { useUser } from '../../hooks/useUser';

const STATES = {
  INIT: 0,
  LOADING: 1,
  INPUT_ERROR: 2,
  UPDATE_ERROR: 3,
};

const SettingPrefs = () => {
  const options = {
    OLV: 'OLV',
    LAV: 'LAV',
    OVV: 'OVV',
    VEG: 'VEG',
    CST: 'CST',
  };

  const [selectedOption, setSelectedOption] = useState('');
  const [state, setState] = useState(STATES.INIT);
  const { updateUserCondition } = useUser();

  const handleSubmitPrefs = async () => {
    if (selectedOption === '') {
      setState(STATES.INPUT_ERROR);
      return setTimeout(() => {
        setState(STATES.INIT);
      }, 2000);
    }

    setState(STATES.LOADING);
    const update = await updateUserCondition(selectedOption);

    if (update && !update.error) {
      router.push('/home');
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

          <Text style={styles.subtitle}>
            ¿Qué tipo de dieta seguís? Seleccioná una opción.
          </Text>
          <SwitchOption
            onPress={() => {
              setSelectedOption(options.OLV);
            }}
            title='Ovo-lacto-vegetariana'
            description='Incluye huevos y productos lácteos, pero excluye carne, aves,
              pescado y mariscos.'
            selected={selectedOption === options.OLV}
          />
          <SwitchOption
            onPress={() => {
              setSelectedOption(options.LAV);
            }}
            title='Lacto-vegetariana'
            description='Incluye productos lácteos y excluye huevos, carne, aves, pescado
              y mariscos.'
            selected={selectedOption === options.LAV}
          />
          <SwitchOption
            onPress={() => {
              setSelectedOption(options.OVV);
            }}
            title='Ovo-vegetariana'
            description='Incluye huevos, pero excluye lácteos, carne, aves, pescado y
              mariscos.'
            selected={selectedOption === options.OVV}
          />
          <SwitchOption
            onPress={() => {
              setSelectedOption(options.VEG);
            }}
            title='Vegana'
            description='Excluye todos los productos de origen animal. Se basa únicamente
              en alimentos de origen vegetal.'
            selected={selectedOption === options.VEG}
          />
          <SwitchOption
            disabled={true}
            title='Personalizada (Próximamente)'
            description='Permite agregar o quitar cada una de las opciones según tus
              preferencias.'
          />

          <MainButtonWithLoading
            onPress={handleSubmitPrefs}
            value='Continuar'
            loading={state === STATES.LOADING}
          />
        </View>

        {state === STATES.INPUT_ERROR && (
          <ErrorPopUp
            title='Ocurrió un error.'
            subtitle='Por favor, seleccioná una opción.'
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

export default SettingPrefs;
