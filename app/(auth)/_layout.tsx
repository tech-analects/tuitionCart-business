// in your layout file (_layout.js)
import { Stack } from 'expo-router';
import { ImageBackground } from 'react-native';
import { ImagePaths } from '../../constants/ImagePaths';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        // headerBackground: () => (
        //   <ImageBackground
        //     source={ImagePaths.loginBg}
        //     style={{ flex: 1 }}
        //     resizeMode="cover"
        //   />
        // ),
        headerShown:false,
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
      }}
    />
  );
}
