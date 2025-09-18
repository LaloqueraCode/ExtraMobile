import { View, Text, StyleSheet, FlatList, Image, TextInput, Pressable } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

const mockFriends = [
  { id: "1", name: "Anna Hudson", image: "https://i.pravatar.cc/150?img=1", online: true },
  { id: "2", name: "Emily Ford", image: "https://i.pravatar.cc/150?img=2", online: true },
  { id: "3", name: "Carla Jackson", image: "https://i.pravatar.cc/150?img=3", online: false },
  { id: "4", name: "Jackie Luna", image: "https://i.pravatar.cc/150?img=4", online: false },
  { id: "5", name: "Miyuki Ito", image: "https://i.pravatar.cc/150?img=5", online: true },
  { id: "6", name: "Michael Jones", image: "https://i.pravatar.cc/150?img=6", online: false },
  { id: "7", name: "Alex Rivera", image: "https://i.pravatar.cc/150?img=7", online: true },
  { id: "8", name: "Emma Stone", image: "https://i.pravatar.cc/150?img=8", online: false },
  { id: "9", name: "Sam Davis", image: "https://i.pravatar.cc/150?img=9", online: true },
  { id: "10", name: "Kelly Morales", image: "https://i.pravatar.cc/150?img=10", online: false },
  { id: "11", name: "Jack Spencer", image: "https://i.pravatar.cc/150?img=11", online: true },
  { id: "12", name: "Veronica Lee", image: "https://i.pravatar.cc/150?img=12", online: true },
];

export default function MyFriends() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const filteredFriends = mockFriends.filter((friend) =>
    friend.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Friends</Text>

      <TextInput
        style={styles.searchBar}
        placeholder="Search"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredFriends}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <Pressable
            style={styles.friendItem}
            onPress={() =>
              router.push({
                pathname: "/user/people",
                params: { name: item.name, image: item.image },
              })
            }
          >
            <View style={styles.avatarContainer}>
              <Image source={{ uri: item.image }} style={styles.avatar} />
              {item.online && <View style={styles.onlineIndicator} />}
            </View>
            <Text style={styles.friendName} numberOfLines={1}>
              {item.name}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 50, paddingHorizontal: 15 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 15 },
  searchBar: {
    backgroundColor: "#f1f1f1",
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },
  grid: { paddingBottom: 20 },
  friendItem: {
    flex: 1,
    alignItems: "center",
    marginBottom: 25,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 6,
  },
  onlineIndicator: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#4CAF50",
    position: "absolute",
    bottom: 8,
    right: 4,
    borderWidth: 2,
    borderColor: "#fff",
  },
  friendName: { fontSize: 13, color: "#333", textAlign: "center", width: 80 },
});
