import { useRef, useMemo, useState, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import ProductShortInfo from './productShortInfo';
import ProductFullInfo from './productFullInfo';
import { useProduct } from '../../hooks/useProduct';
import ProductNotFound from './productNotFound';

type Props = {
  scannedCode: string;
  close: () => void;
  style?: Object;
};

const ProductBottomSheet = ({ scannedCode, close, style }: Props) => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['30%', '100%'], []);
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
      snapPoints={snapPoints}
      animateOnMount={true}
      enablePanDownToClose={true}
      onClose={close}
      onChange={handleSnapPointChange}
      handleIndicatorStyle={styles.bottomSheetHandle}
      style={style}
    >
      {productInfo &&
        (isExpanded ? (
          <ProductFullInfo scannedCode={scannedCode}></ProductFullInfo>
        ) : (
          <ProductShortInfo
            scannedCode={scannedCode}
            productInfo={productInfo}
            matchedCrits={matchedCrits}
          ></ProductShortInfo>
        ))}
      {productInfo === null && <ProductNotFound />}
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
