import {
  TouchableOpacity,
  Text,
  StyleSheet,
  GestureResponderEvent,
} from 'react-native';

type Props = {
  onPress: (event: GestureResponderEvent) => void;
  style?: Object;
  textStyle?: Object;
  value: string;
};

export const MainButton = (props: Props) => {
  return (
    <TouchableOpacity
      style={[styles.submitBtn, props.style]}
      onPress={props.onPress}
    >
      <Text style={[styles.submitText, props.textStyle]}>{props.value}</Text>
    </TouchableOpacity>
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
