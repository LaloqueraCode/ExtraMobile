import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from "react-native";
import { router } from "expo-router";

const mockFriends = [
  { id: "1", image: "https://i.pravatar.cc/150?img=1" },
  { id: "2", image: "https://i.pravatar.cc/150?img=2" },
  { id: "3", image: "https://i.pravatar.cc/150?img=3" },
  { id: "4", image: "https://i.pravatar.cc/150?img=4" },
  { id: "5", image: "https://i.pravatar.cc/150?img=5" },
];

export default function AddFriends() {
  return (
    <View style={styles.container}>
      {/* Botón skip arriba */}
      <TouchableOpacity style={styles.skipButton} onPress={() => router.push("/user/home")}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Foto principal */}
      <Image
        source={{ uri: "https://i.pravatar.cc/200?img=12" }}
        style={styles.profileImage}
      />

      {/* Texto */}
      <Text style={styles.title}>Find Friends</Text>
      <Text style={styles.subtitle}>
        Tell your friends about the app so that they join you on Happening faster 🚀
      </Text>

      {/* Lista de amigos sugeridos */}
      <FlatList
        data={mockFriends}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.friendsList}
        renderItem={({ item }) => (
          <Image source={{ uri: item.image }} style={styles.friendAvatar} />
        )}
      />

      <Text style={styles.friendsCount}>20 of your friends are here</Text>

      {/* Botones */}
      <TouchableOpacity style={styles.button} onPress={() => router.push("/user/home")}>
        <Text style={styles.buttonText}>Add from Contacts</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: "#4267B2" }]} onPress={() => router.push("/user/home")}>
        <Text style={styles.buttonText}>Add from Facebook</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  skipButton: { position: "absolute", top: 50, right: 20 },
  skipText: { color: "#ff6b6b", fontWeight: "600", fontSize: 16 },
  profileImage: { width: 120, height: 120, borderRadius: 75, marginBottom: 20 ,marginTop: 120},
  title: { fontSize: 40, fontWeight: "bold", marginBottom: 8, color: "#333" },
  subtitle: { textAlign: "center", marginBottom: 24, color: "#666", fontSize: 16 },
  friendsList: { marginBottom: 10 },
  friendAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginHorizontal: 5,
  },
  friendsCount: { fontSize: 13, color: "#888", marginBottom: 20 },
  button: {
    backgroundColor: "#ff6b6b",
    paddingVertical: 15,
    borderRadius: 12,
    marginVertical: 8,
    width: "80%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
