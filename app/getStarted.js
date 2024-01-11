import { View, Text } from 'react-native';
import DevTools from '../components/devTools';
import { IS_DEVELOPMENT } from '@env';

export default GetStarted = () => {
  return (
    <>
      <View>
        <Text>Get Started!</Text>
      </View>
      {IS_DEVELOPMENT == 1 && <DevTools></DevTools>}
    </>
  );
};
