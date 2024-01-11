import { useRef, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  useFonts,
  Inter_300Light,
  Inter_400Regular,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import BottomSheet from '@gorhom/bottom-sheet';
import ProductShortInfo from './productShortInfo';
import ProductFullInfo from './productFullInfo';

export default ProductBottomSheet = ({ scannedCode, close }) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['30%', '100%'], []);
  const [isExpanded, setIsExpanded] = useState(false);

  let [fontsLoaded, fontError] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const handleSnapPointChange = (index) => {
    if (index === 1) {
      setIsExpanded(true);
    } else {
      setIsExpanded(false);
    }
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      animateOnMount={true}
      enablePanDownToClose={true}
      onClose={close}
      onChange={handleSnapPointChange}
      style={styles.bottomSheet}
      handleIndicatorStyle={styles.bottomSheetHandle}
    >
      {isExpanded ? (
        <ProductFullInfo scannedCode={scannedCode}></ProductFullInfo>
      ) : (
        <ProductShortInfo scannedCode={scannedCode}></ProductShortInfo>
      )}
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  bottomSheetHandle: {
    width: '30%',
    marginVertical: 10,
  },
});
