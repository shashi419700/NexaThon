import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");
const BOX = width * 0.42;

export default function ChatContainer() {
  const navigation = useNavigation();

  const scale1 = useRef(new Animated.Value(1)).current;
  const scale2 = useRef(new Animated.Value(1)).current;
  const scale3 = useRef(new Animated.Value(1)).current;
  const scale4 = useRef(new Animated.Value(1)).current;

  const pressIn = (scale) => {
    Animated.spring(scale, {
      toValue: 0.94,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = (scale) => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const goTo = (screen) => {
    navigation.getParent()?.navigate(screen);
  };

  const Card = ({ icon, title, scale, screen }) => (
    <TouchableOpacity
      onPress={() => goTo(screen)}
      onPressIn={() => pressIn(scale)}
      onPressOut={() => pressOut(scale)}
      activeOpacity={0.9}
    >
      <Animated.View style={[styles.box, { transform: [{ scale }] }]}>
        <LinearGradient
          colors={["#1e293b", "#0f172a"]}
          style={styles.gradient}
        >
          <Icon name={icon} size={38} color="#38bdf8" />
          <Text style={styles.title}>{title}</Text>
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Mental Health Support</Text>

      <View style={styles.grid}>
        <Card icon="robot" title="AI Chat" scale={scale1} screen="AIChat" />

        <Card
          icon="image-search"
          title="Check Images"
          scale={scale2}
          screen="CheckImages"
        />

        <Card
          icon="account-heart"
          title="Counselors"
          scale={scale3}
          screen="Counselors"
        />

        <Card
          icon="meditation"
          title="Stress Relief"
          scale={scale4}
          screen="StressRelief"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    alignItems: "center",
    paddingTop: 30,
  },

  header: {
    fontSize: 26,
    color: "#f1f5f9",
    marginBottom: 30,
    fontWeight: "700",
  },

  grid: {
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  box: {
    width: BOX,
    height: BOX,
    borderRadius: 18,
    marginBottom: 20,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },

    elevation: 6,
  },

  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#e2e8f0",
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
  },
});