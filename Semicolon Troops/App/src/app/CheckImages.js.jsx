import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import axios from "axios";
import * as Speech from "expo-speech";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const { width } = Dimensions.get("window");

export default function VoiceChatScreen() {

  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hi Shashi 👋 I'm here to listen. How are you feeling today?",
      sender: "ai",
    },
  ]);

  const [recording, setRecording] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.25,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopPulse = () => {
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);
  };

  const getAIReply = async (text) => {
    try {
      const res = await axios.post("http://10.186.3.63:5000/api/chat", {
        message: text,
      });

      return res.data.reply;
    } catch {
      return "Sorry, I'm having trouble connecting right now.";
    }
  };

  const speak = (text) => {
    Speech.speak(text);
  };

  const handleVoice = async () => {
    if (!recording) {
      setRecording(true);
      startPulse();

      const userText = "I feel stressed today";

      const userMessage = {
        id: Date.now().toString(),
        text: userText,
        sender: "user",
      };

      setMessages((prev) => [...prev, userMessage]);

      const aiReply = await getAIReply(userText);

      const aiMessage = {
        id: Date.now().toString(),
        text: aiReply,
        sender: "ai",
      };

      setMessages((prev) => [...prev, aiMessage]);

      speak(aiReply);

      setRecording(false);
      stopPulse();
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
        {!isUser && (
          <View style={styles.avatar}>
            <Icon name="robot-outline" size={20} color="#3B82F6" />
          </View>
        )}

        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.aiBubble,
          ]}
        >
          <Text style={styles.text}>{item.text}</Text>
        </View>

        {isUser && (
          <View style={styles.avatar}>
            <Icon name="account-circle" size={22} color="#2563EB" />
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.header}>AI Voice Companion</Text>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
      />

      <View style={styles.micPanel}>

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
    backgroundColor: "#F1F5F9",
  },

  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 20,
    color: "#0F172A",
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 6,
  },

  avatar: {
    marginHorizontal: 6,
  },

  bubble: {
    maxWidth: width * 0.72,
    padding: 14,
    borderRadius: 18,
  },

  userBubble: {
    backgroundColor: "#2563EB",
  },

  aiBubble: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  text: {
    fontSize: 15,
    color: "#0F172A",
  },

  micPanel: {
    alignItems: "center",
    paddingBottom: 30,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#E2E8F0",
    paddingTop: 15,
  },

  micButton: {
    backgroundColor: "#2563EB",
    height: 70,
    width: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  micText: {
    marginTop: 10,
    color: "#64748B",
    fontSize: 13,
  },

});