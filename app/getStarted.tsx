import { View, Text, Image, StyleSheet } from 'react-native';
import { TextInput, MainButton, SwitchOption } from '../components/ui-elements';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import { useState } from 'react';
import { router } from 'expo-router';
import { useUser } from '../hooks/useUser';

const GetStarted = () => {
  const configStage = {
    SETTING_NAME: 1,
    SETTING_PREFS: 2,
  };

  const options = {
    OLV: 1,
    LAV: 2,
    OVV: 3,
    VEG: 4,
    CST: 5,
  };

  const [currentStage, setCurrentStage] = useState(configStage.SETTING_NAME);
  const [name, setName] = useState('');
  const [selectedOption, setSelectedOption] = useState(0);
  const { updateUserName, updateUserCondition } = useUser();

  const handleSubmitName = async () => {
    const error = await updateUserName(name.trim());
    if (!error) {
      setCurrentStage(configStage.SETTING_PREFS);
    }
  };

  const handleSubmitPrefs = async () => {
    if (selectedOption != 0) {
      const error = await updateUserCondition(selectedOption);
      if (!error) {
        router.replace('/home');
      }
    }
  };

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}>
        <View style={styles.header}>
          <Image
            style={styles.logo}
            source={require('../assets/imagotipo.png')}
          />
        </View>
        {currentStage === configStage.SETTING_NAME && (
          <View style={styles.main}>
            <Text style={styles.title}>Empecemos.</Text>
            <Text style={styles.subtitle}>¿Cómo te llamás?</Text>
            <TextInput
              placeholder='Tu nombre'
              inputMode='text'
              onChangeText={(newName) => setName(newName)}
            ></TextInput>

            <MainButton onPress={handleSubmitName} value='Continuar' />
          </View>
        )}

        {currentStage === configStage.SETTING_PREFS && (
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

            <MainButton onPress={handleSubmitPrefs} value='Continuar' />
          </View>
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

export default GetStarted;
