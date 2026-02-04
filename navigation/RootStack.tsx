import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AdviceScreen from "../screens/AdviceScreen";
import ImageScreen from "../screens/ImageScreen";


export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Profile: undefined;
  Advice: undefined;
  Image: undefined;
  
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStack() {
  return (
  <Stack.Navigator
    screenOptions={{
      headerShown: true,
      headerStyle: {
        backgroundColor: "#ffffff",
      },
      headerTitleStyle: {
        fontWeight: "600",
        fontSize: 18,
      },
      headerTintColor: "#000",
      headerShadowVisible: true,
    }}
  >
    <Stack.Screen
      name="Splash"
      component={SplashScreen}
      options={{ headerShown: false }}   // no header on splash
    />

    <Stack.Screen
      name="Login"
      component={LoginScreen}
      options={{ title: "Login" }}
    />

    <Stack.Screen
      name="Register"
      component={RegisterScreen}
      options={{ title: "Register" }}
    />

    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: "Home" }}
    />

    <Stack.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: "Profile" }}
    />
    <Stack.Screen name="Advice" component={AdviceScreen} />
<Stack.Screen name="Image" component={ImageScreen} />

  </Stack.Navigator>
);

  
}
