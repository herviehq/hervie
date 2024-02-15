import { useRef, useMemo, useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import ProductShortInfo from './productShortInfo';
import ProductFullInfo from './productFullInfo';
import { useProduct } from '../../hooks/useProduct';
import ProductNotFound from './productNotFound';
import Constants from 'expo-constants';

type Props = {
  scannedCode: string;
  close: () => void;
  style?: Object;
};

const ProductBottomSheet = ({ scannedCode, close, style }: Props) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['100%'], []);
  const snapPointsNotFound = useMemo(() => ['30%'], []);
  const [isExpanded, setIsExpanded] = useState(false);
  const { checkProduct } = useProduct();
  const [productInfo, setProductInfo] = useState<ProductInfo | null>();
  const [matchedCrits, setMatchedCrits] = useState<Crit[] | null>(null);

  const handleSnapPointChange = (index: number) => {
    if (index === 1) {
      setIsExpanded(true);
    } else {
      setIsExpanded(false);
    }
  };

  const handleCheck = async () => {
    if (scannedCode) {
      const product = await checkProduct(parseInt(scannedCode));
      if (product) {
        setProductInfo(product.productInfo);
        setMatchedCrits(product.matchedCrits);
      } else {
        setProductInfo(null);
      }
    }
  };

  useEffect(() => {
    handleCheck();
  }, []);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={0}
      snapPoints={productInfo ? snapPoints : snapPointsNotFound}
      animateOnMount={true}
      enablePanDownToClose={true}
      onClose={close}
      onChange={handleSnapPointChange}
      topInset={Constants.statusBarHeight}
      handleIndicatorStyle={styles.bottomSheetHandle}
      enableDynamicSizing={true}
    >
      <BottomSheetView>
        {productInfo &&
          (isExpanded ? (
            <ProductFullInfo
              scannedCode={scannedCode}
              productInfo={productInfo}
              matchedCrits={matchedCrits}
            ></ProductFullInfo>
          ) : (
            <ProductShortInfo
              scannedCode={scannedCode}
              productInfo={productInfo}
              matchedCrits={matchedCrits}
            ></ProductShortInfo>
          ))}
        {productInfo === null && <ProductNotFound />}
      </BottomSheetView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  bottomSheetHandle: {
    width: '10%',
    marginVertical: 10,
  },
});

export default ProductBottomSheet;
