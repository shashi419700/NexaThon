import React, { useRef, useState, useEffect } from "react";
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
import { LinearGradient } from "expo-linear-gradient";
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

  const wave1 = useRef(new Animated.Value(1)).current;
  const wave2 = useRef(new Animated.Value(1)).current;
  const wave3 = useRef(new Animated.Value(1)).current;

  const animateWave = (anim, delay) => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 2,
          duration: 2000,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 1,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  useEffect(() => {
    if (recording) {
      animateWave(wave1, 0);
      animateWave(wave2, 400);
      animateWave(wave3, 800);
    }
  }, [recording]);

  const getAIReply = async (text) => {
    try {
      const res = await axios.post("http://10.186.3.63:5000/api/chat", {
        message: text,
      });

      return res.data.reply;
    } catch {
      return "Server not responding.";
    }
  };

  const speak = (text) => {
    Speech.speak(text);
  };

  const handleVoice = async () => {
    if (!recording) {
      setRecording(true);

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
      <Text style={styles.header}>AI Voice Assistant</Text>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
      />

      <View style={styles.voiceArea}>
        
        {/* Wave circles */}
        {recording && (
          <>
            <Animated.View
              style={[
                styles.wave,
                { transform: [{ scale: wave1 }], opacity: 0.4 },
              ]}
            />
            <Animated.View
              style={[
                styles.wave,
                { transform: [{ scale: wave2 }], opacity: 0.3 },
              ]}
            />
            <Animated.View
              style={[
                styles.wave,
                { transform: [{ scale: wave3 }], opacity: 0.2 },
              ]}
            />
          </>
        )}

        <TouchableOpacity onPress={handleVoice}>
          <LinearGradient
            colors={["#4F46E5", "#06B6D4"]}
            style={styles.micButton}
          >
            <Icon name="microphone" size={34} color="white" />
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.micText}>
          {recording ? "Listening..." : "Tap to talk"}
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
    fontSize: 24,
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
    padding: 14,
    borderRadius: 18,
  },

  userBubble: {
    backgroundColor: "#3B82F6",
  },

  aiBubble: {
    backgroundColor: "#1E293B",
  },

  text: {
    color: "#F1F5F9",
    fontSize: 15,
  },

  voiceArea: {
    alignItems: "center",
    paddingBottom: 40,
    justifyContent: "center",
  },

  micButton: {
    height: 80,
    width: 80,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  micText: {
    marginTop: 12,
    color: "#94A3B8",
  },

  wave: {
    position: "absolute",
    height: 200,
    width: 200,
    borderRadius: 100,
    backgroundColor: "#3B82F6",
  },
});