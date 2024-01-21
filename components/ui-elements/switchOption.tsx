import {
  Text,
  Pressable,
  StyleSheet,
  GestureResponderEvent,
} from 'react-native';

type Props = {
  selected?: boolean;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  title: string;
  description: string;
};

export const SwitchOption = (props: Props) => {
  return (
    <Pressable
      style={[
        styles.option,
        props.selected && styles.selectedOption,
        props.disabled && styles.disabledOption,
      ]}
      onPress={props.onPress}
      disabled={props.disabled}
    >
      <Text style={styles.optionTitle}>{props.title}</Text>
      <Text style={styles.optionDescription}>{props.description}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  option: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#d9d9d9',
    borderRadius: 10,
  },
  selectedOption: {
    backgroundColor: '#60e7b2',
    borderColor: '#60e7b2',
  },
  disabledOption: {
    backgroundColor: '#d9d9d9',
  },
  optionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    marginBottom: 8,
  },
  optionDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textAlign: 'center',
  },
});
