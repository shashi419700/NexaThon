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

      // Login success
      navigation.replace("Tabs");
    } catch (error) {
      setLoading(false);
      console.log(error)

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
              <Text style={styles.logo}></Text>
              <Text style={styles.brand}>🧠 MindCare</Text>
            </View>

            {/* TITLE */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>Sign in to your account</Text>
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
          </View>

          {/* IMAGE SECTION */}
          <View style={styles.imageSection}>
            <Image
              source={require("../../assets/icon.png")}
              style={styles.image}
              resizeMode="contain"
            />

            <Text style={styles.imageTitle}>
              Connect with language partners worldwide
            </Text>

            <Text style={styles.imageSubtitle}>
              Practice conversations, make friends, and improve your language
              skills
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
    elevation: 6,
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    justifyContent: "center",
  },

  logo: {
    fontSize: 30,
    marginRight: 8,
  },

  brand: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0b3d91",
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
    color: "#555",
    marginTop: 4,
  },

  inputGroup: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    marginBottom: 6,
    color: "#444",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
  },

  inputError: {
    borderColor: "#ef4444",
  },

  button: {
    backgroundColor: "#0b3d91",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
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

  imageSection: {
    marginTop: 30,
    alignItems: "center",
  },

  image: {
    width: width * 0.6,
    height: width * 0.6,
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
