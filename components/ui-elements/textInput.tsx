import {
  InputModeOptions,
  TextInput as RNTextInput,
  StyleSheet,
} from 'react-native';

type Props = {
  style?: Object;
  placeholder: string;
  inputMode: InputModeOptions;
  onChangeText: (text: string) => void;
  editable?: boolean;
};

export const TextInput = (props: Props) => {
  return (
    <RNTextInput
      style={[styles.input, props.style]}
      placeholder={props.placeholder}
      inputMode={props.inputMode}
      onChangeText={props.onChangeText}
      editable={props.editable}
    ></RNTextInput>
  );
};

const styles = StyleSheet.create({
  input: {
    width: '100%',
    fontFamily: 'Inter_400Regular',
    fontSize: 18,
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#d9d9d9',
    marginBottom: 20,
  },
});
