import { router } from 'expo-router';
import { useUser } from '../hooks/useUser';
import { Dimensions, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

const Index = () => {
  const { session } = useAuth();
  const { isFirstTime } = useUser();

  useEffect(() => {
    if (!session) {
      router.replace('/login');
    }
    if (session && isFirstTime === true) {
      router.replace('/getStarted');
    }
    if (session && isFirstTime === false) {
      router.replace('/home');
    }
  }, [session, isFirstTime]);
  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}></View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: Dimensions.get('screen').height,
    backgroundColor: '#60e7b2',
  },
});

export default Index;
