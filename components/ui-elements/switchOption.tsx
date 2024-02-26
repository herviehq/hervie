import {
  Text,
  StyleSheet,
  GestureResponderEvent,
  TouchableOpacity,
} from 'react-native';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

type Props = {
  selected?: boolean;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  title: string;
  description: string;
};

export const SwitchOption = (props: Props) => {
  let backgroundColor = useSharedValue('#ffffff');
  let borderColor = useSharedValue('#d9d9d9');
  let elevation = useSharedValue(0);

  if (props.selected) {
    backgroundColor.value = '#60e7b2';
    borderColor.value = '#60e7b2';
    elevation.value = 2;
  } else {
    if (props.disabled) {
      backgroundColor.value = '#d9d9d9';
      borderColor.value = '#d9d9d9';
      elevation.value = 0;
    } else {
      backgroundColor.value = '#ffffff';
      borderColor.value = '#d9d9d9';
      elevation.value = 0;
    }
  }

  const animatedStyles = useAnimatedStyle(() => {
    return {
      backgroundColor: withTiming(backgroundColor.value, { duration: 100 }),
      borderColor: withTiming(borderColor.value, { duration: 100 }),
      elevation: withTiming(elevation.value, { duration: 100 }),
    };
  });

  return (
    <Animated.View style={[styles.option, animatedStyles]}>
      <TouchableOpacity
        style={styles.pressable}
        onPress={props.onPress}
        disabled={props.disabled}
      >
        <Text style={styles.optionTitle}>{props.title}</Text>
        <Text style={styles.optionDescription}>{props.description}</Text>
      </TouchableOpacity>
    </Animated.View>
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
  pressable: {
    width: '100%',
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: '#60e7b2',
    borderColor: '#60e7b2',
    elevation: 2,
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
