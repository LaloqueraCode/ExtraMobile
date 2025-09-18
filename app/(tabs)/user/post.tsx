import React, { useEffect } from "react";
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity, FlatList } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useLocalStorage } from "../../../hooks/useLocalStorage";
import { LucideArrowLeft, LucideHeart, LucideMessageCircle } from "lucide-react-native";

const { width } = Dimensions.get("window");

export default function Post() {
  const params = useLocalSearchParams();
  const raw = params.item as string | undefined;
  const item = raw ? JSON.parse(raw) : null;

  const { setValue: setLastViewed } = useLocalStorage<string>("lastViewedPost", null);

  useEffect(() => {
    if (item) setLastViewed(item.id);
  }, [item, setLastViewed]);

  if (!item) {
    return (
      <View style={styles.center}>
        <Text>No post data</Text>
      </View>
    );
  }

  // Mock comentarios
  const comments = [
    { id: "1", user: "Michael Jones", text: "Mira mama, estoy desarrollando una app:D", time: "10:35 PM" },
    { id: "2", user: "Kathy Kari", text: "Sin miedo al exito, ni al fracaso", time: "11:40 PM" },
    { id: "3", user: "Miguel Hidalgo", text: "Viva Mexico!", time: "12:26 AM" },
  ];

  return (
    <View style={styles.container}>
      {/* Imagen de portada */}
      <Image source={{ uri: item.image }} style={styles.hero} />

      {/* Botón de retroceso */}
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <LucideArrowLeft strokeWidth={2} color="#fff" />
      </TouchableOpacity>

      {/* Card superpuesto */}
      <View style={styles.card}>
        {/* Fila usuario */}
        <View style={styles.userRow}>
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.user}>{item.user}</Text>
            <Text style={styles.meta}>120k Followers</Text>
          </View>
          <TouchableOpacity style={styles.followBtn}>
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Follow</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <LucideMessageCircle size={18} color="#666" />
            <Text style={styles.statText}>180 Comments</Text>
          </View>
          <View style={styles.statItem}>
            <LucideHeart size={18} color="#666" />
            <Text style={styles.statText}>10.5k People</Text>
          </View>
          <View style={styles.statAvatars}>
            {[1, 2, 3, 4].map((i) => (
              <Image
                key={i}
                source={{ uri: `https://i.pravatar.cc/100?img=${i}` }}
                style={styles.statAvatar}
              />
            ))}
          </View>
        </View>

        {/* Lista de comentarios */}
        <FlatList
          data={comments}
          keyExtractor={(c) => c.id}
          renderItem={({ item }) => (
            <View style={styles.comment}>
              <Text style={styles.commentUser}>{item.user}</Text>
              <Text style={styles.commentText}>{item.text}</Text>
              <Text style={styles.commentTime}>{item.time}</Text>
            </View>
          )}
        />
      </View>

      {/* Botón de escribir comentario */}
      <TouchableOpacity style={styles.commentBtn}>
        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 18 }}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8EDEB" },
  hero: { width: width, height: width * 1.1, resizeMode: "cover" },
  back: {
    position: "absolute",
    top: 50,
    left: 16,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 20,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: -30,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
  },
  userRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  user: { fontWeight: "700", fontSize: 16 },
  meta: { color: "#999", fontSize: 12 },
  followBtn: {
    backgroundColor: "#ff6b6b",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  statItem: { flexDirection: "row", alignItems: "center" },
  statText: { marginLeft: 6, fontSize: 13, color: "#666" },
  statAvatars: { flexDirection: "row" },
  statAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginLeft: -8,
    borderWidth: 2,
    borderColor: "#fff",
  },
  comment: { marginBottom: 14 },
  commentUser: { fontWeight: "bold", fontSize: 13, marginBottom: 2 },
  commentText: { color: "#333", fontSize: 13, marginBottom: 2 },
  commentTime: { fontSize: 11, color: "#aaa" },
  commentBtn: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    backgroundColor: "#ff6b6b",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
