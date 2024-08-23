import { StyleSheet, Text, View, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useUser } from '../../hooks/useUser';
import moment from 'moment';
import { getConditionName } from '../../utils/apiUtils';

const Cuenta = () => {
  const { user } = useUser();

  const memberFrom = moment(user?.createdAt).format('DD/MM/YYYY');
  const conditionName = getConditionName(user?.conditionCode);

  return (
    <>
      <StatusBar style='dark' translucent={false} hidden={false} />
      <View style={styles.container}>
        <Image source={require('../../assets/user-banner.png')} style={styles.userBanner}></Image>
        <View style={styles.userInfo}>
          <View style={styles.userInfoHeader}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userID}>#{user?.hervieid}</Text>
          </View>
          <Text style={styles.userInfoAboutTitle}>Acerca de mí</Text>
          <View style={styles.userInfoAbout}>
            <View style={styles.userInfoAboutRow}>
              <Text style={styles.userInfoAboutKey}>Miembro desde:</Text>
              <Text  style={styles.userInfoAboutValue}>{memberFrom}</Text>
            </View>
            <View style={styles.userInfoAboutRow}>
              <Text style={styles.userInfoAboutKey}>Dieta actual:</Text>
              <Text style={styles.userInfoAboutValue}>{conditionName}</Text>
            </View>
          </View>
          <Text style={styles.userInfoLogout}>Cerrar sesión</Text>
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
    backgroundColor: '#fff'
  },
  userBanner: {
    height: '15%',
    width: '100%',
    resizeMode: 'cover',
  },
  userInfo: {
    backgroundColor: '#fff',
    width: '90%',
    padding: 20,
    elevation: 2,
    borderRadius: 10,
    marginTop: '-10%'
  },
  userInfoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14
  },
  userName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },
  userID: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: '#60e7b2',
    paddingHorizontal: 20,
    borderRadius: 99
  },
  userInfoAboutTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8
  },
  userInfoAbout: {
    marginBottom: 12
  },
  userInfoAboutRow: {
    flexDirection: 'row',
  },
  userInfoAboutKey: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    marginRight: 4
  },
  userInfoAboutValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
  },
  userInfoLogout: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textDecorationLine: 'underline',
    color: '#4a4a4a'
  }
});

export default Cuenta;
