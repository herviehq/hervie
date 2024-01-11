import { View, Text, Button, StyleSheet } from 'react-native';
import { useUser } from '../hooks/useUser';
import { router } from 'expo-router';

export default DevTools = () => {
  const { userData, setIsLogged } = useUser();
  const handleLogout = () => {
    setIsLogged(false);
    router.replace('/');
  };
  const handleLogin = () => {
    setIsLogged(true);
    router.replace('/home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DevTools</Text>
      {userData.isLogged ? (
        <Button title="Logout" color="#ffffff" onPress={handleLogout}></Button>
      ) : (
        <Button title="Login" color="#ffffff" onPress={handleLogin}></Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    bottom: 20,
    zIndex: 999,
    padding: 10,
    backgroundColor: '#000000',
    opacity: 0.7,
    borderRadius: 10,
  },
  title: {
    color: '#ffffff',
  },
});
