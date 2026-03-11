import React, { useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View
} from "react-native";

const { width } = Dimensions.get("window");

const ITEM_HEIGHT = 260;

const data = [
  {
    title: "Track Your Mood",
    desc: "Record and analyze your daily emotions to understand patterns and improve your overall mental wellbeing.",
    img: require("../../assets/mood.jpg"),
  },
  {
    title: "Academic Stress",
    desc: "Manage academic pressure from exams, assignments, and deadlines with healthy coping strategies.",
    img: require("../../assets/stress.jpg"),
  },
  {
    title: "Career Anxiety",
    desc: "Deal with uncertainty about your future career and learn ways to stay confident and focused.",
    img: require("../../assets/career.jpg"),
  },
  {
    title: "Social Pressure",
    desc: "Overcome the stress of peer comparison and build confidence in your own personal journey.",
    img: require("../../assets/social.jpg"),
  },
  {
    title: "Burnout Detection",
    desc: "Identify early signs of mental exhaustion and take proactive steps to restore balance in your life.",
    img: require("../../assets/burnout.jpg"),
  },
  {
    title: "Meditation",
    desc: "Practice guided meditation techniques to calm your mind, reduce stress, and improve focus.",
    img: require("../../assets/meditation.jpg"),
  },
  {
    title: "Healthy Lifestyle",
    desc: "Adopt better sleep, nutrition, and exercise habits to support both mental and physical health.",
    img: require("../../assets/healthy.jpg"),
  },
  {
    title: "Counselor Support",
    desc: "Connect with trained professionals who can guide you through emotional and psychological challenges.",
    img: require("../../assets/counselor.jpg"),
  },
  {
    title: "Peer Support",
    desc: "Share your thoughts and experiences with others in a safe and supportive community.",
    img: require("../../assets/peer.jpg"),
  },
  {
    title: "Stress Management",
    desc: "Learn practical techniques to control stress and maintain emotional stability during difficult times.",
    img: require("../../assets/management.jpg"),
  },
  {
    title: "Emotional Awareness",
    desc: "Develop a deeper understanding of your emotions and how they influence your thoughts and behavior.",
    img: require("../../assets/emotional.jpg"),
  },
  {
    title: "Mental Health Matters",
    desc: "Prioritize your mental wellbeing and take small steps every day toward a healthier and happier life.",
    img: require("../../assets/mental.jpg"),
  },
];

export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Mental Health</Text>

      <Animated.FlatList
        data={data}
        keyExtractor={(_, i) => i.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        renderItem={({ item, index }) => {
          const inputRange = [
            -1,
            0,
            ITEM_HEIGHT * index,
            ITEM_HEIGHT * (index + 2),
          ];

          const scale = scrollY.interpolate({
            inputRange,
            outputRange: [1, 1, 1, 0.9],
          });

          const opacity = scrollY.interpolate({
            inputRange,
            outputRange: [1, 1, 1, 0.4],
          });

          return (
            <Animated.View
              style={[styles.card, { transform: [{ scale }], opacity }]}
            >
              {/* FIXED IMAGE */}
              <Image source={item.img} style={styles.image} />

              <View style={styles.textBox}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.desc}>{item.desc}</Text>
              </View>
            </Animated.View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  header: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#1E293B",
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 20,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 170,
  },

  textBox: {
    padding: 15,
  },

  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  desc: {
    color: "#CBD5F5",
    marginTop: 5,
  },
});