import { PostgrestError } from '@supabase/supabase-js';
import { supabaseClient } from './init';

type Crit = {
  id_crit: number;
  nombre_crit: string;
};

// type RawCrit = {
//   id_condicion: number;
//   id_crit: number;
//   nombre_condicion: string;
//   nombre_crit: string;
// };

// type ProcessedCrit = {
//   id_condicion: number;
//   nombre_condicion: string;
//   crits: Crit[];
// };

// function groupCrits(arr: RawCrit[]): ProcessedCrit[] {
//   const tempObj: { [id: number]: ProcessedCrit } = {};

//   arr.forEach((item) => {
//     const { id_condicion, nombre_condicion, id_crit, nombre_crit } = item;

//     if (tempObj[id_condicion]) {
//       tempObj[id_condicion].crits.push({ id_crit, nombre_crit });
//     } else {
//       tempObj[id_condicion] = {
//         id_condicion,
//         nombre_condicion,
//         crits: [{ id_crit, nombre_crit }],
//       };
//     }
//   });
//   const resultado = Object.values(tempObj);
//   return resultado;
// }

export const getUserInfoByUUID = async (uuid: string) => {
  const { data, error } = (await supabaseClient.rpc('get_user_info_by_uuid', {
    param_id: uuid,
  })) as { data: UserInfo; error: PostgrestError | null };
  return { data, error };
};

// export const getUserCritsByUUID = async (uuid: string) => {
//   const { data, error } = (await supabaseClient.rpc('get_user_crits_by_uuid', {
//     param_id: uuid,
//   })) as { data: RawCrit[]; error: PostgrestError | null };
//   const processedData = groupCrits(data);
//   return { data: processedData, error };
// };
export const getUserCritsByUUID = async (uuid: string) => {
  const { data, error } = (await supabaseClient.rpc('get_user_crits_by_uuid', {
    param_id: uuid,
  })) as { data: Crit[]; error: PostgrestError | null };
  return { data, error };
};

export const getUserConditionByUUID = async (uuid: string) => {
  const { data, error } = await supabaseClient
    .from('usuarios')
    .select('id_condicion')
    .eq('uuid', uuid);
  return { data, error };
};

export const updateUserNameByUUID = async (uuid: string, name: string) => {
  const { error } = await supabaseClient
    .from('Usuarios')
    .update({ nombre: name })
    .eq('uuid', uuid);
  return { error };
};

export const updateUserConditionByUUID = async (
  uuid: string,
  condition: string
) => {
  const { error } = await supabaseClient
    .from('Usuarios')
    .update({ id_condicion: condition })
    .eq('uuid', uuid);
  return { error };
};
