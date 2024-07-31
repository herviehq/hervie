import { useEffect, useState } from 'react';
import {
  getProductCritsByBarcode,
  getProductInfoByBarcode,
} from '../supabase/product';
import { useUser } from './useUser';

export const useProduct = () => {
  const { crits: userCrits } = useUser();

  const matchCrits = (productCrits: LegacyCrit[], userCrits: LegacyCrit[]) => {
    return userCrits.filter((userCrit) => {
      return productCrits.some((productCrit) => {
        return userCrit.id_crit === productCrit.id_crit; // return the ones with equal id
      });
    });
  };

  const checkProduct = async (barcode: number) => {
    const { data: productInfo, error: infoError } =
      await getProductInfoByBarcode(barcode);
    if (productInfo && !infoError) {
      const { data: productCrits, error: critsError } =
        await getProductCritsByBarcode(barcode);
      if (!critsError && userCrits) {
        const matchedCrits = matchCrits(productCrits, userCrits);
        return { productInfo, matchedCrits };
      }
    }
  };

  return {
    checkProduct,
  };
};
