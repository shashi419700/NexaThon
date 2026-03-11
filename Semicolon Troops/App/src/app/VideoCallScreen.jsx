import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

import { CameraView, useCameraPermissions } from "expo-camera";

export default function VideoCallScreen({ route, navigation }) {
  const { counselor } = route.params;

  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState("front");

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    requestPermission();
    return (
      <View style={styles.permission}>
        <Text style={{ color: "white" }}>Camera permission required</Text>
      </View>
    );
  }

  function toggleCamera() {
    setFacing((current) => (current === "front" ? "back" : "front"));
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* Counselor Video */}
      <Image
        source={{ uri: counselor.image }}
        style={styles.remoteVideo}
      />

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{counselor.name}</Text>
        <Text style={styles.calling}>Video Call Connected</Text>
      </View>

      {/* Self Camera */}
      <CameraView
        style={styles.selfCamera}
        facing={facing}
      />

      {/* Controls */}
      <View style={styles.controls}>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>🔇</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.endBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.btnText}>📞</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={toggleCamera}
        >
          <Text style={styles.btnText}>📷</Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },

  remoteVideo: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  info: {
    alignItems: "center",
    marginTop: 40,
  },

  name: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  calling: {
    color: "#ccc",
    marginTop: 5,
  },

  selfCamera: {
    position: "absolute",
    bottom: 120,
    right: 20,
    width: 120,
    height: 160,
    borderRadius: 10,
    overflow: "hidden",
  },

  controls: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
  },

  btn: {
    backgroundColor: "#444",
    padding: 20,
    borderRadius: 50,
  },

  endBtn: {
    backgroundColor: "red",
    padding: 20,
    borderRadius: 50,
  },

  btnText: {
    fontSize: 20,
    color: "white",
  },

  permission: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
});