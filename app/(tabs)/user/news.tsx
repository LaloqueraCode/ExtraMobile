import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function News() {
  const stories = [
    { name: "Miranda", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" },
    { name: "Taylor", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { name: "John", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
    { name: "Emma", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
    { name: "Chris", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9" },
    { name: "Sophia", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
  ];

  const friends = [
    "https://randomuser.me/api/portraits/men/12.jpg",
    "https://randomuser.me/api/portraits/women/34.jpg",
    "https://randomuser.me/api/portraits/men/22.jpg",
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/53.jpg",
    "https://randomuser.me/api/portraits/women/60.jpg",
    "https://randomuser.me/api/portraits/men/64.jpg",
    "https://randomuser.me/api/portraits/women/84.jpg",
    "https://randomuser.me/api/portraits/men/47.jpg",
    "https://randomuser.me/api/portraits/women/61.jpg",
    "https://randomuser.me/api/portraits/men/38.jpg",
    "https://randomuser.me/api/portraits/women/82.jpg",
  ];

  const chats = [
    {
      name: "Jenny Kat",
      message: "You know, I’ve had some beers just sitting in my fridge.",
      time: "45 mins",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      unread: true,
    },
    {
      name: "Kelly Kai",
      message: "Great! Love it.",
      time: "Yesterday",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      unread: false,
    },
    {
      name: "Max Chris",
      message: "Woo.. Congrats!",
      time: "Tue",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      unread: false,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>What's New</Text>
          <TouchableOpacity>
            <Text style={styles.showAll}>Show all</Text>
          </TouchableOpacity>
        </View>

        {/* Stories */}
        <FlatList
          data={stories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <View style={styles.storyCard}>
              <Image source={{ uri: item.image }} style={styles.storyImage} />
              {/* overlay para degradado */}
              <View style={styles.storyOverlay} />
              <Text style={styles.storyName}>{item.name}</Text>
            </View>
          )}
          contentContainerStyle={{ paddingHorizontal: 12 }}
        />

        {/* Friends online */}
        <Text style={styles.friendsTitle}>{friends.length} Friends online</Text>
        <FlatList
          data={friends}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <View style={styles.friendContainer}>
              <Image source={{ uri: item }} style={styles.friendAvatar} />
              <View style={styles.onlineDot} />
            </View>
          )}
          contentContainerStyle={{ paddingHorizontal: 12 }}
        />

        {/* Recent Conversations */}
        <Text style={styles.sectionTitle}>Recent Conversations</Text>
        {chats.map((chat, i) => (
          <View key={i} style={styles.chatRow}>
            <Image source={{ uri: chat.image }} style={styles.chatAvatar} />
            <View style={styles.chatTextContainer}>
              <Text style={styles.chatName}>{chat.name}</Text>
              <Text
                style={[
                  styles.chatMessage,
                  chat.unread && { fontWeight: "600", color: "#000" },
                ]}
                numberOfLines={1}
              >
                {chat.message}
              </Text>
            </View>
            <View style={styles.chatMeta}>
              <Text style={styles.chatTime}>{chat.time}</Text>
              {chat.unread && <View style={styles.unreadDot} />}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Icon name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 50, // bajamos para que no choque con la hora
    paddingBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#222" },
  showAll: { fontSize: 14, fontWeight: "500", color: "#FF8C7A" },

  storyCard: {
    width: 110,
    height: 160,
    borderRadius: 14,
    overflow: "hidden",
    marginRight: 12,
  },
  storyImage: { width: "100%", height: "100%" },
  storyOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  storyName: {
    position: "absolute",
    bottom: 8,
    left: 8,
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
  },

  friendsTitle: { marginTop: 16, marginLeft: 16, marginBottom: 16, fontSize: 14, color: "#666" },
  friendContainer: { marginRight: 12 },
  friendAvatar: { width: 50, height: 50, borderRadius: 25 },
  onlineDot: {
    position: "absolute",
    right: 2,
    bottom: 2,
    width: 12,
    height: 12,
    backgroundColor: "#4CAF50",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#fff",
  },

  sectionTitle: {
    marginTop: 20,
    marginLeft: 16,
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  chatRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  chatAvatar: { width: 52, height: 52, borderRadius: 26, marginRight: 12 },
  chatTextContainer: { flex: 1 },
  chatName: { fontSize: 15, fontWeight: "600", color: "#111" },
  chatMessage: { fontSize: 14, color: "#666", marginTop: 2 },
  chatMeta: { alignItems: "flex-end", marginLeft: 8 },
  chatTime: { fontSize: 12, color: "#999" },
  unreadDot: {
    marginTop: 6,
    width: 10,
    height: 10,
    backgroundColor: "#FF5A5F",
    borderRadius: 5,
  },

  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    backgroundColor: "#FF5A5F",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});
