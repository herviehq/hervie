import { View, Text, Button, StyleSheet } from 'react-native';
import { useUser } from '../hooks/useUser';
import { router } from 'expo-router';

const DevTools = () => {
  const { userData, setIsLogged, setFirstTime } = useUser();
  const handleLogin = () => {
    setIsLogged(false);
    router.replace('/');
  };
  const handleHome = () => {
    router.replace('/home');
  };
  const handleGetStarted = () => {
    setIsLogged(true);
    setFirstTime(true);
    router.replace('/getStarted');
  };
  const handleChangeIsLogged = () => {
    setIsLogged(!userData.isLogged);
  };
  const handleChangeFirstTime = () => {
    setFirstTime(!userData.firstTime);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DevTools</Text>
      <View style={styles.buttonsView}>
        <Button
          title={`Logged: ${userData.isLogged}`}
          color='#ffffff'
          onPress={handleChangeIsLogged}
        ></Button>
        <Button
          title={`FT: ${userData.firstTime}`}
          color='#ffffff'
          onPress={handleChangeFirstTime}
        ></Button>
        <Button title='Login' color='#ffffff' onPress={handleLogin}></Button>
        <Button
          title={`Get Started`}
          color='#ffffff'
          onPress={handleGetStarted}
        ></Button>
        <Button title='Home' color='#ffffff' onPress={handleHome}></Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    bottom: 20,
    zIndex: 999,
    padding: 10,
    backgroundColor: '#000000',
    opacity: 0.7,
  },
  title: {
    color: '#ffffff',
    marginBottom: 10,
  },
  buttonsView: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default DevTools;
