import { router, Stack } from "expo-router";
import { useContext, useEffect } from "react";
import { StatusBar } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import UserProvider, { UserContext } from "./UserContext";
import Toast from "react-native-toast-message";
import * as Notifications from "expo-notifications";

SplashScreen.preventAutoHideAsync();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, // 👈 shows banner (top-screen alert)
    shouldShowList: true, // 👈 adds to notification drawer
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function RootLayout() {
  return (
    <UserProvider>
      <AppContent />
       <Toast/>
    </UserProvider>
  );
}

export function AppContent() {
  const { isLoggedIn, isChecking } = useContext(UserContext);

  const [fontsLoaded] = useFonts({
    Roboto: require("../assets/fonts/Roboto-VariableFont_wdth,wght.ttf"),
  });

  useEffect(() => {
    async function hideSplashIfReady() {
      // Wait until BOTH fonts are loaded and user check is done
      if (fontsLoaded && !isChecking) {
        console.log("✅ Fonts and user state ready — hiding splash",isLoggedIn);
        await SplashScreen.hideAsync();
        if(isLoggedIn){
          router.replace('/(main)/(tabs)/home')
        }else{
          router.replace('/(auth)/login')
        }
      }
    }
    hideSplashIfReady();
  }, [fontsLoaded, isChecking,isLoggedIn]);

    useEffect(() => {
  // Handler when user taps a notification (foreground or background)
  const subscription = Notifications.addNotificationResponseReceivedListener(
    (response) => {
      const data = response.notification.request.content.data; // ✅ access data here
      console.log("Notification tapped:", data);

      if (data?.url) {
        router.push(data.url); // push the URL directly
      }
    }
  );

  // Check if app was launched from a killed state
  const checkInitialNotification = async () => {
    const lastNotification =
      await Notifications.getLastNotificationResponseAsync();
    const data = lastNotification?.notification?.request?.content?.data;

    if (data?.url) {
      router.push(data.url);
    }
  };

  checkInitialNotification();

  return () => subscription.remove();
}, []);

  if (!fontsLoaded || isChecking) {
    // Keep splash visible while loading
    console.log("no font loaded adn cjecking is true")
    return null;
  }

  return (
    <>
      <StatusBar
        backgroundColor="transparent"
        translucent
        barStyle="light-content"
      />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
