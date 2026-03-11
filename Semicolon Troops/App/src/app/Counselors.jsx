import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from "react-native";

const counselors = [
  {
    id: "1",
    name: "Dr. Priya Sharma",
    specialty: "Stress & Anxiety",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
  },
  {
    id: "2",
    name: "Dr. Amit Verma",
    specialty: "Student Mental Health",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400",
  },
  {
    id: "3",
    name: "Dr. Neha Kapoor",
    specialty: "Depression Counseling",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400",
  },
  {
    id: "4",
    name: "Dr. Rahul Mehta",
    specialty: "Career Stress",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    id: "5",
    name: "Dr. Sneha Gupta",
    specialty: "Relationship Issues",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
  },
  {
    id: "6",
    name: "Dr. Arjun Singh",
    specialty: "Anxiety Therapy",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: "7",
    name: "Dr. Kavita Joshi",
    specialty: "Emotional Wellness",
    image: "https://randomuser.me/api/portraits/women/35.jpg",
  },
  {
    id: "8",
    name: "Dr. Rohit Sharma",
    specialty: "Motivation Coaching",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: "9",
    name: "Dr. Anjali Patel",
    specialty: "Student Guidance",
    image: "https://randomuser.me/api/portraits/women/40.jpg",
  },
  {
    id: "10",
    name: "Dr. Deepak Kumar",
    specialty: "Mental Wellness",
    image: "https://randomuser.me/api/portraits/men/50.jpg",
  },
  {
    id: "11",
    name: "Dr. Pooja Mishra",
    specialty: "Family Counseling",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: "12",
    name: "Dr. Vikram Rao",
    specialty: "Trauma Therapy",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
  },
  {
    id: "13",
    name: "Dr. Riya Sen",
    specialty: "Self Confidence",
    image: "https://randomuser.me/api/portraits/women/52.jpg",
  },
  {
    id: "14",
    name: "Dr. Karan Malhotra",
    specialty: "Stress Therapy",
    image: "https://randomuser.me/api/portraits/men/21.jpg",
  },
  {
    id: "15",
    name: "Dr. Aisha Khan",
    specialty: "Mental Health",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: "16",
    name: "Dr. Mohit Agarwal",
    specialty: "Student Anxiety",
    image: "https://randomuser.me/api/portraits/men/70.jpg",
  },
  {
    id: "17",
    name: "Dr. Tanya Roy",
    specialty: "Mindfulness Therapy",
    image: "https://randomuser.me/api/portraits/women/72.jpg",
  },
  {
    id: "18",
    name: "Dr. Sameer Khan",
    specialty: "Motivation Counseling",
    image: "https://randomuser.me/api/portraits/men/74.jpg",
  },
  {
    id: "19",
    name: "Dr. Meera Nair",
    specialty: "Emotional Balance",
    image: "https://randomuser.me/api/portraits/women/80.jpg",
  },
  {
    id: "20",
    name: "Dr. Aditya Das",
    specialty: "Student Support",
    image: "https://randomuser.me/api/portraits/men/82.jpg",
  },
];

export default function Counselors({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("ChatScreen", { counselor: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.specialty}>{item.specialty}</Text>

        <TouchableOpacity
          style={styles.chatBtn}
          onPress={() => navigation.navigate("ChatScreen", { counselor: item })}
        >
          <Text style={styles.btnText}>Start Chat</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connect with Counselors</Text>

      <FlatList
        data={counselors}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 16,
    marginBottom: 15,
    padding: 12,
    alignItems: "center",
  },

  image: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

  info: {
    marginLeft: 15,
    flex: 1,
  },

  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  specialty: {
    color: "#94a3b8",
    marginTop: 4,
  },

  chatBtn: {
    marginTop: 8,
    backgroundColor: "#6366f1",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignSelf: "flex-start",
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});