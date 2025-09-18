import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { LucideArrowLeft, LucideHeart, LucideUsers, LucideShare2 } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function People() {
  const { name, image } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Contenedor de la portada */}
      <View style={styles.header}>
        {/* Imagen */}
        <Image source={{ uri: image as string }} style={styles.coverImage} />

        {/* Gradiente */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)"]}
          style={styles.gradient}
        />

        {/* Botón de retroceso */}
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <LucideArrowLeft strokeWidth={2} color="#fff" />
        </TouchableOpacity>

        {/* Overlay con nombre y botón */}
        <View style={styles.overlay}>
            <View style={styles.textContainer}>
                <Text style={styles.title}>{name}</Text>
                <Text style={styles.username}>@{name}</Text>
            </View>
            <TouchableOpacity style={styles.subscribeBtn}>
                <Text style={styles.subscribeText}>Follow</Text>
            </TouchableOpacity>
        </View>

      </View>

      {/* Info principal */}
      <View style={styles.infoContainer}>
        <Text style={styles.description}>
          The Daily Fashion magazine is about everyday fashion news & industry trends
          for fashion lovers and industry professionals. Subscribe to all the latest
          trends in one place.
        </Text>

        {/* Icon row */}
        <View style={styles.iconRow}>
            <View style={styles.iconItem}>
                <LucideUsers color="#333" />
                <Text style={styles.iconLabel}>20 Friends</Text>
            </View>

            <View style={styles.friendsAvatars}>
                {[5, 6, 7, 8, 9].map((i) => (
                <Image
                    key={i}
                    source={{ uri: `https://i.pravatar.cc/100?img=${i}` }}
                    style={styles.friendAvatar}
            />
                ))}
            </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    position: "relative",
    width: width,
    height: 450,
  },
  coverImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
  },
  back: {
    position: "absolute",
    top: 50,
    left: 16,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 20,
  },
  overlay: {
    position: "absolute",
    bottom: 30,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    zIndex: 11,
  },
  textContainer: {
  flexDirection: "column",
    },
  title: { fontSize: 34, fontWeight: "bold", color: "#fff", marginLeft: 14 },
  username: { fontSize: 16, color: "#eee", marginTop: 4, marginBottom: 12, marginLeft: 14 },
  subscribeBtn: {
    marginTop: 12,
    marginRight: 15,
    marginBottom: 10,
    backgroundColor: "#ff6b6b",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  subscribeText: { color: "#fff", fontWeight: "bold" },
  infoContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
  },
  description: {
    fontSize: 18,
    color: "#55555594",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 14,
    marginBottom: 22
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 25,
  },
  iconItem: { marginLeft: 18,flexDirection: "row", alignItems: "center" },
  iconLabel: { marginLeft: 12, fontSize: 14, color: "#333", fontWeight: "500" },
  friendsAvatars: { flexDirection: "row", marginRight: 22 },
friendAvatar: {
  width: 45,
  height: 45,
  borderRadius: 22,
  marginLeft: -5, // superposición estilo stack
  borderWidth: 3,
  borderColor: "#fff",
},
});
