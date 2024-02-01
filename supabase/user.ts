import { PostgrestError } from '@supabase/supabase-js';
import { supabaseClient } from './init';

type Crit = {
  id_crit: number;
  nombre_crit: string;
};

export const getUserInfoByUUID = async (uuid: string) => {
  const { data, error } = (await supabaseClient.rpc('get_user_info_by_uuid', {
    param_id: uuid,
  })) as { data: UserInfo; error: PostgrestError | null };
  return { data, error };
};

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
  conditionId: number
) => {
  const { error } = await supabaseClient
    .from('Usuarios')
    .update({ id_condicion: conditionId })
    .eq('uuid', uuid);
  return { error };
};
