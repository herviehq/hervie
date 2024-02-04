import { Redirect } from 'expo-router';
import { useUser } from '../hooks/useUser';
import { Dimensions, Image, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../hooks/useAuth';
import { useEffect, useState } from 'react';

const Index = () => {
  const { session } = useAuth();
  const { userInfo } = useUser();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (session !== undefined && userInfo !== undefined) {
      setIsReady(true);
    }
  }, [session, userInfo]);

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <Image
        style={styles.container}
        source={require('../assets/splash.png')}
      ></Image>
      {isReady &&
        (session ? (
          userInfo?.nombre !== null && userInfo?.id_condicion !== null ? (
            <Redirect href='/home' />
          ) : (
            <Redirect href='/getStarted' />
          )
        ) : (
          <Redirect href='/login' />
        ))}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: Dimensions.get('screen').height,
  },
});

export default Index;
