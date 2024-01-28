import { Redirect } from 'expo-router';
import { useUser } from '../hooks/useUser';
import { Dimensions, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../hooks/useAuth';

const Index = () => {
  const { session } = useAuth();
  const { isFirstTime } = useUser();

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}></View>
      {!session && <Redirect href='/login' />}
      {session && isFirstTime === true && <Redirect href='/getStarted' />}
      {session && isFirstTime === false && <Redirect href='/home' />}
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
