import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  TextInput,
} from 'react-native';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import DevTools from '../components/devTools';
import { IS_DEVELOPMENT } from '@env';
import { useState } from 'react';
import { router } from 'expo-router';

export default GetStarted = () => {
  const configStage = {
    SETTING_NAME: 1,
    SETTING_PREFS: 2,
  };

  const [currentStage, setCurrentStage] = useState(configStage.SETTING_NAME);
  const [name, setName] = useState('');
  const [selectedOption, setSelectedOption] = useState(1);

  let [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const handleSubmitName = () => {
    setCurrentStage(configStage.SETTING_PREFS);
  };

  const handleSubmitPrefs = () => {
    router.replace('/home');
  };

  return (
    <>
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
              style={styles.input}
              placeholder='Tu nombre'
              inputMode='text'
              onChangeText={(newName) => setName(newName)}
            ></TextInput>

            <Pressable style={styles.submitBtn} onPress={handleSubmitName}>
              <Text style={styles.submitText}>Continuar</Text>
            </Pressable>
          </View>
        )}

        {currentStage === configStage.SETTING_PREFS && (
          <View style={styles.main}>
            <Text style={styles.title}>Empecemos.</Text>

            <Text style={styles.subtitle}>
              ¿Qué tipo de dieta seguís? Seleccioná una opción.
            </Text>
            <Pressable
              style={[
                styles.option,
                selectedOption === 1 && styles.selectedOption,
              ]}
              onPress={() => {
                setSelectedOption(1);
              }}
            >
              <Text style={styles.optionTitle}>Ovo-lacto-vegetariana</Text>
              <Text style={styles.optionDescription}>
                Incluye huevos y productos lácteos, pero excluye carne, aves,
                pescado y mariscos.
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.option,
                selectedOption === 2 && styles.selectedOption,
              ]}
              onPress={() => {
                setSelectedOption(2);
              }}
            >
              <Text style={styles.optionTitle}>Lacto-vegetariana</Text>
              <Text style={styles.optionDescription}>
                Incluye productos lácteos y excluye huevos, carne, aves, pescado
                y mariscos.
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.option,
                selectedOption === 3 && styles.selectedOption,
              ]}
              onPress={() => {
                setSelectedOption(3);
              }}
            >
              <Text style={styles.optionTitle}>Ovo-vegetariana</Text>
              <Text style={styles.optionDescription}>
                Incluye huevos, pero excluye lácteos, carne, aves, pescado y
                mariscos.
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.option,
                selectedOption === 4 && styles.selectedOption,
              ]}
              onPress={() => {
                setSelectedOption(4);
              }}
            >
              <Text style={styles.optionTitle}>Vegana</Text>
              <Text style={styles.optionDescription}>
                Excluye todos los productos de origen animal. Se basa únicamente
                en alimentos de origen vegetal.
              </Text>
            </Pressable>
            <Pressable
              style={[styles.option, styles.disabledOption]}
              disabled={true}
              onPress={() => {
                setSelectedOption(5);
              }}
            >
              <Text style={styles.optionTitle}>
                Personalizada (Próximamente)
              </Text>
              <Text style={styles.optionDescription}>
                Permite agregar o quitar cada una de las opciones según tus
                preferencias.
              </Text>
            </Pressable>

            <Pressable style={styles.submitBtn} onPress={handleSubmitPrefs}>
              <Text style={styles.submitText}>Continuar</Text>
            </Pressable>
          </View>
        )}
      </View>
      {IS_DEVELOPMENT == 1 && <DevTools></DevTools>}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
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
  input: {
    width: '100%',
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#d9d9d9',
    marginBottom: 20,
  },
  option: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
  },
  selectedOption: {
    backgroundColor: '#60e7b2',
    borderColor: '#60e7b2',
  },
  disabledOption: {
    backgroundColor: '#d9d9d9',
  },
  optionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    marginBottom: 8,
  },
  optionDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textAlign: 'center',
  },
  submitBtn: {
    backgroundColor: '#60e7b2',
    marginTop: 10,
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
