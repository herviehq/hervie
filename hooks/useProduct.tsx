import { getProductByCode } from '../services/products';
import { useAuth } from './useAuth';
import { useUser } from './useUser';

export const useProduct = () => {
  const { condition } = useUser();
  const { session } = useAuth();

  const matchCrits = (productCrits: Crit[], userCrits: Crit[]) => {
    return userCrits.filter((userCrit) => {
      return productCrits.some((productCrit) => {
        return userCrit.id === productCrit.id; // return the ones with equal id
      });
    });
  };

  const checkProduct = async (code: string) => {
    if (session && condition) {
      const { data, error } = await getProductByCode(code, session.accessToken);
      if (data && !error) {
        const matchedCrits = matchCrits(data.product.crits, condition.crits);
        return { product: data.product, matchedCrits };
      }
    }
    return { product: null, matchedCrits: null}
  };

  return {
    checkProduct,
  };
};
