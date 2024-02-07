import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { router } from 'expo-router';

const DevTools = () => {
  const { signOut } = useAuth();

  const handleRoot = () => {
    router.replace('/');
  };
  const handleLogin = () => {
    router.replace('/login');
  };
  const handleHome = () => {
    router.replace('/home');
  };
  const handleGetStarted = () => {
    router.replace('/getStarted/settingName');
  };

  const handleLogout = () => {
    signOut();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DevTools</Text>
      <View style={styles.buttonsView}>
        <Button title='Root' color='#ffffff' onPress={handleRoot}></Button>
        <Button title='Login' color='#ffffff' onPress={handleLogin}></Button>
        <Button
          title={`Get Started`}
          color='#ffffff'
          onPress={handleGetStarted}
        ></Button>
        <Button title='Home' color='#ffffff' onPress={handleHome}></Button>
        <Button title='Logout' color='#ffffff' onPress={handleLogout}></Button>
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
    justifyContent: 'center',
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
    justifyContent: 'space-around',
  },
});

export default DevTools;
