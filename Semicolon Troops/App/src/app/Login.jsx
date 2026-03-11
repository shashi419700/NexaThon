import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import API from "../services/api";

const { width } = Dimensions.get("window");

export default function LoginScreen() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();

  const validate = () => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!loginData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(loginData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!loginData.password) {
      newErrors.password = "Password is required";
    } else if (loginData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const res = await API.post("/auth/login", loginData);

      console.log(res.data);

      setLoading(false);

      navigation.replace("Tabs");
    } catch (error) {
      setLoading(false);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server error");
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* CARD */}
          <View style={styles.card}>
            {/* LOGO */}
            <View style={styles.logoContainer}>
              <Text style={styles.brand}>🧠 MindCare</Text>
            </View>

            {/* TITLE */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Welcome Back</Text>

              <Text style={styles.subtitle}>
                Take a breath. You're safe here.
              </Text>
            </View>

            {/* EMAIL */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>

              <TextInput
                placeholder="semicolon@gmail.com"
                style={[styles.input, errors.email && styles.inputError]}
                value={loginData.email}
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={(text) =>
                  setLoginData({ ...loginData, email: text })
                }
              />

              {errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            {/* PASSWORD */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>

              <TextInput
                placeholder="••••••••"
                secureTextEntry
                style={[styles.input, errors.password && styles.inputError]}
                value={loginData.password}
                onChangeText={(text) =>
                  setLoginData({ ...loginData, password: text })
                }
              />

              {errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
            </View>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* SIGNUP */}
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Don't have an account?</Text>

              <TouchableOpacity>
                <Text style={styles.signupLink}> Create one</Text>
              </TouchableOpacity>
            </View>

            {/* MOTIVATION */}
            <Text style={styles.motivation}>
              Your mental health matters ❤️
            </Text>
          </View>

          {/* IMAGE SECTION */}
          <View style={styles.imageSection}>
            <Image
              source={require("../../assets/icon.png")}
              style={styles.image}
              resizeMode="contain"
            />

            <Text style={styles.imageTitle}>
              Your safe space for mental wellness
            </Text>

            <Text style={styles.imageSubtitle}>
              Track your mood, talk with AI support, and improve your mental
              well-being every day.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    elevation: 8,
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 20,
  },

  brand: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#22c55e",
  },

  titleContainer: {
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },

  inputGroup: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    marginBottom: 6,
    color: "#334155",
  },

  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
  },

  inputError: {
    borderColor: "#ef4444",
  },

  button: {
    backgroundColor: "#22c55e",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },

  signupText: {
    fontSize: 14,
  },

  signupLink: {
    color: "#22c55e",
    fontWeight: "600",
  },

  errorText: {
    color: "#ef4444",
    marginTop: 4,
    fontSize: 12,
  },

  motivation: {
    textAlign: "center",
    marginTop: 15,
    color: "#94a3b8",
    fontSize: 13,
  },

  imageSection: {
    marginTop: 30,
    alignItems: "center",
  },

  image: {
    width: width * 0.55,
    height: width * 0.55,
  },

  imageTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,
    textAlign: "center",
    color: "#fff",
  },

  imageSubtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#cbd5f5",
    marginTop: 6,
    paddingHorizontal: 20,
  },
});