import { useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import ProductBottomSheet from '../../components/home/productBottomSheet';
import HervieCamera from '../../components/home/hervieCamera';
import TopFloatingBanner from '../../components/home/topFloatingBanner';
import { StatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';

const Cuenta = () => {
  return (
    <>
      <StatusBar style='dark' translucent={true} hidden={false} />
      <View style={styles.container}>
        <Text>Pagina de cuenta</Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  logo: {
    height: 30,
    resizeMode: 'contain',
  },
});

export default Cuenta;
