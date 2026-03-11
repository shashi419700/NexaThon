import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Animated,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { Audio } from "expo-av";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const { width } = Dimensions.get("window");

export default function VoiceChatScreen() {
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hello 👋 I am your AI voice assistant.",
      sender: "ai",
    },
  ]);

  const [recording, setRecording] = useState(false);

  const pulseAnim = useRef(new Animated.Value(1)).current;

  const dummyReplies = [
    "I understand how you feel.",
    "Take a deep breath and relax.",
    "You are doing great today.",
    "Everything will be okay.",
  ];

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.3,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopPulse = () => {
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);
  };

  const playDummyVoice = async () => {
    const { sound } = await Audio.Sound.createAsync(
      require("../../assets/dummy-ai.mp3") // add any mp3 file
    );
    await sound.playAsync();
  };

  const handleVoice = async () => {
    if (!recording) {
      setRecording(true);
      startPulse();

      const userMessage = {
        id: Date.now().toString(),
        text: "🎤 User speaking...",
        sender: "user",
      };

      setMessages((prev) => [...prev, userMessage]);

      setTimeout(async () => {
        const reply =  
          dummyReplies[Math.floor(Math.random() * dummyReplies.length)];

        const aiMessage = {
          id: Date.now().toString(),
          text: reply,
          sender: "ai",
        };

        setMessages((prev) => [...prev, aiMessage]);

        await playDummyVoice();

        setRecording(false);
        stopPulse();
      }, 2500);
    }
  };

  const renderItem = ({ item }) => {
    const isUser = item.sender === "user";

    return (
      <View
        style={[
          styles.row,
          { justifyContent: isUser ? "flex-end" : "flex-start" },
        ]}
      >
        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.aiBubble,
          ]}
        >
          <Text style={styles.text}>{item.text}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Voice AI Assistant</Text>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
      />

      <View style={styles.micContainer}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={styles.micButton}
            onPress={handleVoice}
          >
            <Icon
              name={recording ? "microphone" : "microphone-outline"}
              size={32}
              color="white"
            />
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.micText}>
          {recording ? "Listening..." : "Tap to speak"}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },

  header: {
    color: "white",
    fontSize: 22,
    textAlign: "center",
    marginTop: 20,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    marginVertical: 6,
  },

  bubble: {
    maxWidth: width * 0.75,
    padding: 12,
    borderRadius: 16,
  },

  userBubble: {
    backgroundColor: "#2563EB",
  },

  aiBubble: {
    backgroundColor: "#1E293B",
  },

  text: {
    color: "#F1F5F9",
    fontSize: 15,
  },

  micContainer: {
    alignItems: "center",
    paddingBottom: 30,
  },

  micButton: {
    backgroundColor: "#3B82F6",
    height: 70,
    width: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  micText: {
    marginTop: 10,
    color: "#94A3B8",
  },
});
