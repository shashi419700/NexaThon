import { createStackNavigator } from "@react-navigation/stack";
import AIChatScreen from "../app/AIChatScreen";
import CheckImages from "../app/CheckImages.js";
import Counselors from "../app/Counselors";
import Login from "../app/Login";
import StressRelief from "../app/StressRelief";
import TabNavigator from "./TabNavigator";
import ChatScreen from "../app/ChatScreen";
import VideoCallScreen from "../app/VideoCallScreen";
import StressDetail from "../app/StressDetail";

const Stack = createStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="AIChat" component={AIChatScreen} />
      <Stack.Screen name="CheckImages" component={CheckImages} />
      <Stack.Screen name="Counselors" component={Counselors} />
      <Stack.Screen name="StressRelief" component={StressRelief} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="VideoCallScreen" component={VideoCallScreen} />
      <Stack.Screen name="StressDetail" component={StressDetail} />
    </Stack.Navigator>
  );
}
