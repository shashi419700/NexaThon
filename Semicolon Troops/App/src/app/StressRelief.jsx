import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { stressTips } from "../data/stressTips";

export default function StressRelief({ navigation }) {

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("StressDetail", { tip: item })}
    >
      <Icon name={item.icon} size={28} color="#38bdf8" />

      <View style={styles.textBox}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.short}>{item.short}</Text>
      </View>

      <Icon name="chevron-right" size={24} color="#94a3b8" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Stress Relief</Text>

      <FlatList
        data={stressTips}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },

  textBox: {
    flex: 1,
    marginLeft: 15,
  },

  title: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },

  short: {
    color: "#94a3b8",
    marginTop: 4,
  },
});