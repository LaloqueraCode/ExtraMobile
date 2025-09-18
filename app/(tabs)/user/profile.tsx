import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { LucideHome, LucideSearch, LucideBell, LucideUser } from "lucide-react-native";

const { width, height } = Dimensions.get("window");

export default function Profile() {
  // mock fotos para el grid
  const photos = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    "https://images.unsplash.com/photo-1535930749574-1399327ce78f",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  ];

  // Tamaño calculado para que las dos columnas quepan sin recortarse
  const photoSize = (width - 56) / 2; // paddingHorizontal 20 + gap ~16

  return (
    <View style={styles.container}>
      {/* HEADER / PORTADA */}
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" }}
        style={styles.headerImage}
      />

      {/* CARD BLANCA */}
      <View style={styles.card}>
        {/* AVATAR */}
        <Image source={{ uri: "https://i.pravatar.cc/150?img=12" }} style={styles.avatar} />

        {/* NOMBRE / BIO */}
        <Text style={styles.name}>Kelly Jane</Text>
        <Text style={styles.bio}>Work hard in silence. Let your success be the noise</Text>

        {/* STATS + FOLLOW BUTTON */}
        <View style={styles.statsContainer}>
          <View style={styles.statsGroup}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>1208</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>284</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>

          {/* Follow button alineado al centro vertical del grupo de stats */}
          <TouchableOpacity style={styles.followBtn}>
            <Text style={styles.followText}>Follow</Text>
          </TouchableOpacity>
        </View>

        {/* GRID DE FOTOS */}
        <FlatList
          data={photos}
          numColumns={2}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={[styles.photo, { width: photoSize, height: photoSize }]} />
          )}
          // esto centra/espacia correctamente las columnas
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.photosContainer}
          scrollEnabled={true} // si quieres scrollear, pon true
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  headerImage: {
    width: "100%",
    height: height * 0.28,
    resizeMode: "cover",
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -36,
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 24,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    position: "absolute",
    top: -50,
    alignSelf: "center",
    borderWidth: 4,
    borderColor: "#fff",
  },

  name: { fontSize: 22, fontWeight: "700", textAlign: "center", color: "#333" },
  bio: { fontSize: 13, color: "#777", textAlign: "center", marginTop: 6 },

  /* Stats + Follow */
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 14
  },
  statsGroup: { flexDirection: "row", alignItems: "center" },
  statItem: { alignItems: "center", marginRight: 28 },
  statNumber: { fontSize: 18, fontWeight: "700", color: "#333" },
  statLabel: { fontSize: 12, color: "#777" },

  followBtn: {
    backgroundColor: "#ff6b6b",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  followText: { color: "#fff", fontWeight: "700" },

  /* Fotos */
  photosContainer: {
    paddingTop: 18,
    paddingBottom: 10,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  photo: {
    borderRadius: 12,
    // width y height se establecen dinámicamente en renderItem con photoSize
  },
});
