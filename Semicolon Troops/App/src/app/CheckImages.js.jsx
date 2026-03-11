import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";

export default function CheckImages() {
  const data = [
    {
      title: "Happy",
      img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    },
    {
      title: "Sad",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
    },
    {
      title: "Relax",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Emotion Images</Text>

      {data.map((item, index) => (
        <View key={index} style={styles.card}>
          <Image source={{ uri: item.img }} style={styles.image} />
          <Text style={styles.text}>{item.title}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: "#fff",
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 15,
    marginBottom: 20,
    overflow: "hidden",
  },
  image: {
    height: 180,
    width: "100%",
  },
  text: {
    color: "#fff",
    fontSize: 18,
    padding: 10,
  },
});
