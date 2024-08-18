import { Redirect } from 'expo-router';
import { useUser } from '../hooks/useUser';
import { Dimensions, Image, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../hooks/useAuth';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Index = () => {
  const { session } = useAuth();
  const { user } = useUser();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (session !== undefined && user !== undefined) {
      setIsReady(true);
    }
  }, [session, user]);

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <Image
        style={styles.container}
        source={require('../assets/splash.png')}
      ></Image>
      {isReady &&
        (session && user ? (
          user.name !== null && user.conditionCode !== null ? (
            <Redirect href='/home' />
          ) : (
            <Redirect href='/getStarted/settingName' />
          )
        ) : (
          <Redirect href='/login' />
        ))}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});

export default Index;
