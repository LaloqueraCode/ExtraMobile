import { View, Text, TextInput, TouchableOpacity, ImageBackground, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { BlurView } from "expo-blur";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";


export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("user");
      if (!storedUser) {
        Alert.alert("Error", "No account found. Please Sign Up first.");
        return;
      }

      const userData = JSON.parse(storedUser);

      if (userData.email === email && userData.password === password) {
        // Guardar sesión activa (opcional)
        await AsyncStorage.setItem("loggedInUser", JSON.stringify(userData));

        // Mensaje de bienvenida
        Alert.alert("Success", `Welcome back, ${userData.username}!`);

        // Redirigir a la pantalla home
        router.push("/addFriends");
      } else {
        Alert.alert("Error", "Invalid email or password");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <ImageBackground
      source={{ uri: "https://picsum.photos/800/1600" }}
      style={{ flex: 1 }}
    >
      <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 5, textAlign: "center"}}>Welcome back</Text>
        <Text style={{ fontSize: 16, color: "#ddd", marginBottom: 20, textAlign: "center" }}>Log in with your account</Text>

        <BlurView intensity={50} tint="light" style={{ borderRadius: 12, marginBottom: 15, overflow: "hidden" }}>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#666"
            style={{ padding: 12, fontSize: 16, color: "#000" }}
          />
        </BlurView>

        <BlurView intensity={50} tint="light" style={{ borderRadius: 12, marginBottom: 15, overflow: "hidden" }}>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#666"
            secureTextEntry
            style={{ padding: 12, fontSize: 16, color: "#000" }}
          />
        </BlurView>

        <TouchableOpacity style={{ backgroundColor: "#ff6b6b", padding: 15, borderRadius: 12, alignItems: "center", marginVertical: 15 }} onPress={handleLogin}>
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>Log In</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={{ color: "#fff", textAlign: "center" }}>Don’t have an account? Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  subtitle: { fontSize: 16, color: "#ddd", marginBottom: 20 },
  inputWrapper: { borderRadius: 12, marginBottom: 15, overflow: "hidden" },
  input: { padding: 12, fontSize: 16, color: "#000" },
  button: { backgroundColor: "#ff6b6b", padding: 15, borderRadius: 12, alignItems: "center", marginVertical: 15 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { color: "#fff", textAlign: "center" },
});
