import { useRef, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import ProductShortInfo from './productShortInfo';
import ProductFullInfo from './productFullInfo';

type Props = {
  scannedCode: string;
  close: () => void;
  style?: Object;
};

const ProductBottomSheet = ({ scannedCode, close, style }: Props) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['30%', '100%'], []);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSnapPointChange = (index: number) => {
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
      handleIndicatorStyle={styles.bottomSheetHandle}
      style={style}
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

export default ProductBottomSheet;
