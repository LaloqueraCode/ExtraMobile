import { View, Text, TextInput, TouchableOpacity, ImageBackground, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { BlurView } from "expo-blur";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

export default function Signup() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!username || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const userData = { username, email, password };
      await AsyncStorage.setItem("user", JSON.stringify(userData));
      Alert.alert("Success", "Account created!");
      router.push("/login");
    } catch (error) {
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <ImageBackground
      source={{ uri: "https://picsum.photos/800/1600" }}
      style={styles.container}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Create Account</Text>

        <BlurView intensity={90} tint="light" style={styles.inputWrapper}>
          <TextInput placeholder="Username" value={username} onChangeText={setUsername} placeholderTextColor="#666" style={styles.input} />
        </BlurView>

        <BlurView intensity={90} tint="light" style={styles.inputWrapper}>
          <TextInput placeholder="Email" value={email} onChangeText={setEmail} placeholderTextColor="#666" style={styles.input} />
        </BlurView>

        <BlurView intensity={90} tint="light" style={styles.inputWrapper}>
          <TextInput placeholder="Password" value={password} onChangeText={setPassword} placeholderTextColor="#666" secureTextEntry style={styles.input} />
        </BlurView>

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.link}>Already have an account? Log In</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 50, textAlign: "center" },
  inputWrapper: { borderRadius: 12, marginBottom: 15, overflow: "hidden" },
  input: { padding: 12, fontSize: 16, color: "#000" },
  button: { backgroundColor: "#ff6b6b", padding: 15, borderRadius: 12, alignItems: "center", marginVertical: 15 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { color: "#fff", textAlign: "center" },
});
