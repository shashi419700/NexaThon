// import React, { useState } from "react";
// import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
// import { Canvas } from "@react-three/fiber";
// import { GLView } from "expo-gl";
// import * as THREE from "three";

// const messages = [
//   { id: "1", text: "Hello 👋 How are you feeling today?", from: "ai" },
//   { id: "2", text: "I'm feeling a little stressed.", from: "user" },
// ];

// function Avatar() {
//   return (
//     <mesh rotation={[0, 0.5, 0]}>
//       <sphereGeometry args={[1, 32, 32]} />
//       <meshStandardMaterial color="#6C63FF" />
//     </mesh>
//   );
// }

// export default function ConversationScreen() {

//   const [chat, setChat] = useState(messages);

//   const renderItem = ({ item }) => (
//     <View
//       style={[
//         styles.message,
//         item.from === "user" ? styles.userMsg : styles.aiMsg,
//       ]}
//     >
//       <Text style={styles.msgText}>{item.text}</Text>
//     </View>
//   );

//   return (
//     <View style={styles.container}>

//       {/* 3D Avatar */}
//       <View style={styles.avatarContainer}>
//         <Canvas>
//           <ambientLight intensity={0.5} />
//           <directionalLight position={[2, 2, 2]} />
//           <Avatar />
//         </Canvas>
//       </View>

//       {/* Chat Messages */}
//       <FlatList
//         data={chat}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={{ padding: 20 }}
//       />

//       {/* Mic Button */}
//       <TouchableOpacity style={styles.micBtn}>
//         <Text style={{ fontSize: 22 }}>🎤</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: "#0F1115",
//   },

//   avatarContainer: {
//     height: 220,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   message: {
//     padding: 12,
//     borderRadius: 14,
//     marginBottom: 10,
//     maxWidth: "75%",
//   },

//   userMsg: {
//     alignSelf: "flex-end",
//     backgroundColor: "#6C63FF",
//   },

//   aiMsg: {
//     alignSelf: "flex-start",
//     backgroundColor: "#1E1F25",
//   },

//   msgText: {
//     color: "#fff",
//     fontSize: 15,
//   },

//   micBtn: {
//     position: "absolute",
//     bottom: 40,
//     alignSelf: "center",
//     backgroundColor: "#6C63FF",
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });