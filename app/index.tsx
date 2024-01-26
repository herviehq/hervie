import { Redirect, router } from 'expo-router';
import { useUser } from '../hooks/useUser';
import { Dimensions, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

const Index = () => {
  const { isLogged, isFirstTime } = useUser();

  useEffect(() => {
    console.log(isLogged, isFirstTime);
    if (isLogged === false) {
      router.replace('/login');
    }
    if (isLogged === true && isFirstTime === true) {
      router.replace('/getStarted');
    }
    if (isLogged === true && isFirstTime === false) {
      router.replace('/home');
    }
  }, [isLogged, isFirstTime]);
  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}></View>
      {/* {isLogged === false && <Redirect href='/login' />}
      {isLogged === true && isFirstTime === true && (
        <Redirect href='/getStarted' />
      )}
      {isLogged === true && isFirstTime === false && <Redirect href='/home' />} */}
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
