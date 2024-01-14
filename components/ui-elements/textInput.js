import { TextInput as RNTextInput, StyleSheet } from 'react-native';

export const TextInput = (props) => {
  return (
    <RNTextInput
      style={[styles.input, props.style]}
      placeholder={props.placeholder}
      inputMode={props.inputMode}
      onChangeText={props.onChangeText}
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
