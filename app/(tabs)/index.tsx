// app/index.tsx
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={{ uri: "https://picsum.photos/800/1600" }} // Reemplaza con tu imagen
      style={styles.background}
    >
      {/* Degradado en la parte inferior */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.6)"]}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Be together, anytime, anywhere.</Text>
          <Text style={styles.subtitle}>
            A simple way to text, video chat and share things all in one place.
          </Text>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.loginBtn} onPress={() => router.push("/login")}>
              <Text style={styles.loginText}>Log In</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.signupBtn} onPress={() => router.push("/signup")}>
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
  },
  gradient: {
    width: "100%",
    padding: 20,
    paddingBottom: 50,
  },
  content: {
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#ddd",
    textAlign: "center",
    marginBottom: 30,
  },
  buttons: {
    flexDirection: "row",
    gap: 15,
  },
  loginBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: "center",
  },
  loginText: {
    color: "white",
    fontWeight: "600",
  },
  signupBtn: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 25,
    paddingVertical: 12,
    alignItems: "center",
  },
  signupText: {
    color: "#333",
    fontWeight: "600",
  },
});
