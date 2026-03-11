import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import ChatContainer from "../app/ChatContainer";
import HomeScreen from "../app/home";
import MoodTrackerScreen from "../app/MoodTrackerScreen";
import ProfileScreen from "../app/profile";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,

        tabBarActiveTintColor: "#6366F1",
        tabBarInactiveTintColor: "#64748B",

        tabBarStyle: {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,

          height: 65 + insets.bottom,

          backgroundColor: "#020617",

          paddingTop: 6,
          paddingBottom: insets.bottom,

          borderTopWidth: 0,

          elevation: 15,

          shadowColor: "#6366F1",
          shadowOpacity: 0.25,
          shadowRadius: 15,
          shadowOffset: { width: 0, height: 8 },
        },

        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: 2,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, focused }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          }

          if (route.name === "Mood") {
            iconName = focused ? "happy" : "happy-outline";
          }

          if (route.name === "Chat") {
            iconName = focused ? "chatbubble" : "chatbubble-outline";
          }

          if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return (
            <View
              style={[styles.iconWrapper, focused && styles.activeIconWrapper]}
            >
              <Ionicons
                name={iconName}
                size={22}
                color={focused ? "#6366F1" : color}
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Mood" component={MoodTrackerScreen} />
      <Tab.Screen name="Chat" component={ChatContainer} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    padding: 6,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 40,
    minHeight: 40,
  },
  activeIconWrapper: {
    backgroundColor: "#1E293B",
    transform: [{ scale: 1.08 }],

    shadowColor: "#6366F1",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
});
