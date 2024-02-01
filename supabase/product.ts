import { PostgrestError } from '@supabase/supabase-js';
import { supabaseClient } from './init';

export const getProductInfoByBarcode = async (barcode: number) => {
  const { data, error } = (await supabaseClient.rpc(
    'get_product_info_by_barcode',
    { param_barcode: barcode }
  )) as { data: ProductInfo; error: PostgrestError | null };
  return { data, error };
};

export const getProductCritsByBarcode = async (barcode: number) => {
  const { data, error } = (await supabaseClient.rpc(
    'get_product_crits_by_barcode',
    { param_barcode: barcode }
  )) as { data: Crit[]; error: PostgrestError | null };
  return { data, error };
};
