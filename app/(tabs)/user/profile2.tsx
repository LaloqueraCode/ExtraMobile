import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from "react-native";

const { width } = Dimensions.get("window");

export default function Profile2() {
  const photos = [
    {
      uri: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      likes: 120,
      comments: 45,
    },
    {
      uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      likes: 230,
      comments: 78,
    },
    {
      uri: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
      likes: 540,
      comments: 132,
    },
  ];

  const stories = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1503264116251-35a269479413",
    "https://images.unsplash.com/photo-1487412912498-0447578fcca8",
    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
  ];

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.name}>Miranda West</Text>
        <Text style={styles.location}>New York, USA</Text>
      </View>

      {/* FOTO DE PERFIL (sobresale) */}
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
          }}
          style={styles.avatar}
        />
      </View>

      {/* STATS */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>1,208</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>380</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>

      {/* PHOTOS */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Photos</Text>
          <TouchableOpacity>
            <Text style={styles.showAll}>Show all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={photos}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <View style={styles.photoContainer}>
              <Image source={{ uri: item.uri }} style={styles.photo} />
              <View style={styles.overlay}>
                <Text style={styles.overlayText}>❤️ {item.likes}</Text>
                <Text style={styles.overlayText}>💬 {item.comments}</Text>
              </View>
            </View>
          )}
        />
      </View>

      {/* STORIES */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Stories</Text>
          <TouchableOpacity>
            <Text style={styles.showAll}>Show all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={stories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={styles.story} />
          )}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    backgroundColor: "#FF8C7A",
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: "center",
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },

  avatarContainer: {
    alignItems: "flex-start",
    marginTop: -60,
    marginLeft: 20,
  },
  avatar: {
    width: 110,
    height: 130,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: "#fff",
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginLeft: 52,
    marginTop: 40,
  },
  location: { fontSize: 16, color: "#fff", opacity: 0.9, marginLeft: -4 },

  statsRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingHorizontal: 150,
    marginTop: -80,
    marginBottom: 40,
  },
  statBox: { marginHorizontal: 20, alignItems: "center", marginTop: 22 },
  statNumber: { fontSize: 22, fontWeight: "bold", color: "#141414ff" },
  statLabel: { fontSize: 12, color: "#666" },

  section: { padding: 16 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  showAll: { fontSize: 14, color: "#FF8C7A", fontWeight: "500" },

  photoContainer: {
    position: "relative",
    marginRight: 12,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 16,
  },
  overlay: {
    position: "absolute",
    bottom: 6,
    left: 8,
    right: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  overlayText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "bold",
    textShadowColor: "rgba(0,0,0,0.6)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  story: {
    width: width * 0.55,
    height: 280,
    borderRadius: 16,
    marginRight: 12,
  },
});
