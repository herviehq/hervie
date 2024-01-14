import { Pressable, Text, StyleSheet } from 'react-native';

export const MainButton = (props) => {
  return (
    <Pressable style={[styles.submitBtn, props.style]} onPress={props.onPress}>
      <Text style={[styles.submitText, props.textStyle]}>{props.value}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  submitBtn: {
    backgroundColor: '#60e7b2',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    elevation: 2,
  },
  submitText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },
});
