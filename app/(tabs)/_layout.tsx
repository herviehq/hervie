import { Stack, Tabs } from 'expo-router';
import { Image, StyleSheet } from 'react-native';
import TabBar from '../../components/home/tabBar';

export default function () {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen
        name='home'
        options={{
          title: 'Cámara',
          tabBarIcon: () => (
            <Image
              source={require(`../../assets/tabs/home.png`)}
              style={styles.icon}
            />
          ),
          unmountOnBlur: true,
        }}
      />
      <Tabs.Screen
        name='cuenta'
        options={{
          title: 'Cuenta',
          tabBarIcon: () => (
            <Image
              source={require(`../../assets/tabs/cuenta.png`)}
              style={styles.icon}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
