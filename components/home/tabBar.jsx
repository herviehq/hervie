import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
export default function TabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.main}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            key={index}
            accessibilityRole='button'
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.button}
          >
            <View
              style={[
                styles.imageContainer,
                isFocused && styles.selectedImageContainer,
              ]}
            >
              {options.tabBarIcon()}
            </View>
            <Text style={[styles.text, isFocused && styles.selectedText]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: '#ffffff',
    elevation: 10,
    paddingVertical: 0,
  },

  button: {
    padding: 10,
    alignItems: 'center',
  },

  imageContainer: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 2,
    width: 70,
    marginBottom: 4,
  },

  selectedImageContainer: {
    alignItems: 'center',
    backgroundColor: '#60e7b2',
    borderRadius: 10,
    padding: 2,
    width: 70,
    marginBottom: 4,
  },

  selectedText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },

  text: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },
});
