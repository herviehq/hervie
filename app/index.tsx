import { Redirect } from 'expo-router';
import { useUser } from '../hooks/useUser';
import { Dimensions, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../hooks/useAuth';

const Index = () => {
  const { session } = useAuth();
  const { userInfo } = useUser();

  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}></View>
      {session ? (
        userInfo?.nombre !== null && userInfo?.id_condicion !== null ? (
          <Redirect href='/home' />
        ) : (
          <Redirect href='/getStarted' />
        )
      ) : (
        <Redirect href='/login' />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: Dimensions.get('screen').height,
    backgroundColor: '#000000',
  },
});

export default Index;
