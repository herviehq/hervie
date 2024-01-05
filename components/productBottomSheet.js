import { useRef, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import BottomSheet from '@gorhom/bottom-sheet';

export default ProductBottomSheet = ({ scannedCode, close }) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['25%', '30%'], []);

  let [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={1}
      snapPoints={snapPoints}
      animateOnMount={true}
      enablePanDownToClose={true}
      onClose={close}
      style={styles.bottomSheet}
      handleIndicatorStyle={styles.bottomSheetHandle}
    >
      <View style={styles.bottomSheetView}>
        {scannedCode !== '' ? (
          <>
            <Text style={styles.scannedText}>Escaneaste un código! 🎉🎉</Text>
            <Text style={styles.scannedText}>El código es: {scannedCode}</Text>
          </>
        ) : (
          <Text style={styles.scannedText}>
            Ourrió un error. Intentá nuevamente.
          </Text>
        )}
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  bottomSheetHandle: {
    width: '30%',
    marginVertical: 10,
  },
  scannedText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    marginVertical: 4,
  },
  bottomSheetView: {
    alignItems: 'center',
  },
});
