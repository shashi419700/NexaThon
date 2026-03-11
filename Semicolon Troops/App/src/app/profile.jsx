import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Image
          source={{
            uri: "https://i.pravatar.cc/150?img=12",
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Shashi Kumar</Text>
        <Text style={styles.email}>student@email.com</Text>
      </View>

      {/* Mood Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Mood</Text>

        <View style={styles.moodRow}>
          <Text style={styles.moodEmoji}>🙂</Text>
          <Text style={styles.moodText}>Feeling Good</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Mood Stats</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Happy Days</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Stress Days</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>20</Text>
            <Text style={styles.statLabel}>Entries</Text>
          </View>
        </View>
      </View>

      {/* Menu */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Account</Text>

        <MenuItem icon="settings-outline" text="Settings" />
        <MenuItem icon="shield-checkmark-outline" text="Privacy Policy" />
        <MenuItem icon="help-circle-outline" text="Help & Support" />
        <MenuItem icon="log-out-outline" text="Logout" />
      </View>
    </ScrollView>
  );
}

function MenuItem({ icon, text }) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <Ionicons name={icon} size={22} color="#94A3B8" />
      <Text style={styles.menuText}>{text}</Text>
      <Ionicons name="chevron-forward" size={20} color="#64748B" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  profileHeader: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },

  email: {
    color: "#94A3B8",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#1E293B",
    marginHorizontal: 15,
    marginVertical: 10,
    borderRadius: 18,
    padding: 15,
  },

  cardTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  moodRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  moodEmoji: {
    fontSize: 28,
    marginRight: 10,
  },

  moodText: {
    color: "#CBD5F5",
    fontSize: 16,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statBox: {
    alignItems: "center",
  },

  statNumber: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 4,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },

  menuText: {
    flex: 1,
    marginLeft: 12,
    color: "white",
    fontSize: 15,
  },
});