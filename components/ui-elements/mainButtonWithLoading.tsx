import {
  TouchableOpacity,
  Text,
  StyleSheet,
  GestureResponderEvent,
  ActivityIndicator,
} from 'react-native';

type Props = {
  onPress: (event: GestureResponderEvent) => void;
  style?: Object;
  textStyle?: Object;
  value: string;
  loading: boolean;
};

export const MainButtonWithLoading = (props: Props) => {
  return (
    <TouchableOpacity
      style={[styles.submitBtn, props.style]}
      onPress={props.onPress}
      disabled={props.loading}
    >
      {props.loading ? (
        <ActivityIndicator
          size='large'
          color='#000000'
          style={styles.loading}
        />
      ) : (
        <Text style={[styles.submitText, props.textStyle]}>{props.value}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  submitBtn: {
    height: 50,
    width: 120,
    backgroundColor: '#60e7b2',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff',
    elevation: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },
  loading: {
    width: 10,
    height: 10,
  },
});
