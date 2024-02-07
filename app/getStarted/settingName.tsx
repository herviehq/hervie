import { View, Text, Image, StyleSheet } from 'react-native';
import { TextInput, MainButton } from '../../components/ui-elements';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';
import { useState } from 'react';
import { router } from 'expo-router';
import { useUser } from '../../hooks/useUser';

const SettingName = () => {
  const [name, setName] = useState('');
  const { updateUserName } = useUser();

  const handleSubmitName = async () => {
    const error = await updateUserName(name.trim());
    if (!error) {
      router.push('/getStarted/settingPrefs');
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

          <MainButton onPress={handleSubmitName} value='Continuar' />
        </View>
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
