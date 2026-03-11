import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function StressDetail({ route }) {

  const { tip } = route.params;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      <Icon name={tip.icon} size={70} color="#38bdf8" style={styles.icon} />

      <Text style={styles.title}>{tip.title}</Text>

      <Text style={styles.description}>
        {tip.description}
      </Text>

      {/* Duration */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Duration</Text>
        <Text style={styles.text}>{tip.duration}</Text>
      </View>

      {/* Steps */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Steps</Text>

        {tip.steps?.map((step, index) => (
          <View key={index} style={styles.listRow}>
            <Icon name="check-circle" size={18} color="#22c55e" />
            <Text style={styles.listText}>{step}</Text>
          </View>
        ))}

      </View>

      {/* Benefits */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Benefits</Text>

        {tip.benefits?.map((benefit, index) => (
          <View key={index} style={styles.listRow}>
            <Icon name="star-circle" size={18} color="#38bdf8" />
            <Text style={styles.listText}>{benefit}</Text>
          </View>
        ))}

      </View>

      {/* Tips */}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Helpful Tips</Text>

        {tip.tips?.map((tipItem, index) => (
          <View key={index} style={styles.listRow}>
            <Icon name="lightbulb-outline" size={18} color="#facc15" />
            <Text style={styles.listText}>{tipItem}</Text>
          </View>
        ))}

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  icon: {
    alignSelf: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },

  description: {
    fontSize: 16,
    color: "#cbd5f5",
    lineHeight: 26,
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
    marginBottom: 10,
  },

  text: {
    color: "#cbd5f5",
    fontSize: 16,
  },

  listRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  listText: {
    color: "#cbd5f5",
    fontSize: 15,
    marginLeft: 10,
    flex: 1,
  },

});