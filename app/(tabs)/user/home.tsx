import React, { useCallback, useRef } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Dimensions, TouchableOpacity, NativeScrollEvent, NativeSyntheticEvent, Button } from 'react-native';
import { router } from 'expo-router';
import { useLocalStorage } from '../../../hooks/useLocalStorage';

const posts = [
  { id: '1', user: 'Alice', avatar: 'https://i.pravatar.cc/150?img=1', image: 'https://picsum.photos/400/300?1', caption: 'Beautiful sunset 🌅' },
  { id: '2', user: 'Bob', avatar: 'https://i.pravatar.cc/150?img=2', image: 'https://picsum.photos/400/300?2', caption: 'Coffee time ☕' },
  { id: '3', user: 'Charlie', avatar: 'https://i.pravatar.cc/150?img=3', image: 'https://picsum.photos/400/300?3', caption: 'Adventure awaits 🏔️' },
  { id: '4', user: 'Diana', avatar: 'https://i.pravatar.cc/150?img=4', image: 'https://picsum.photos/400/300?4', caption: 'Love this sunset 🌇' },
  { id: '5', user: 'Eve', avatar: 'https://i.pravatar.cc/150?img=5', image: 'https://picsum.photos/400/300?5', caption: 'Using Mexico filter ✨' },
  { id: '6', user: 'Frank', avatar: 'https://i.pravatar.cc/150?img=6', image: 'https://picsum.photos/400/300?6', caption: 'My love <3' },
  { id: '7', user: 'Dany', avatar: 'https://i.pravatar.cc/150?img=9', image: 'https://picsum.photos/400/300?7', caption: 'Using Mexico filter ✨' },
  { id: '8', user: 'Dipper', avatar: 'https://i.pravatar.cc/150?img=11', image: 'https://picsum.photos/400/300?8', caption: 'My love <3' },
];

export default function Home() {
  const handleLogout = () => {
    router.replace("/"); // te manda al index.tsx
  };
  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - 36) / 2; // padding + gap

  const { value: savedScroll, setValue: setSavedScroll } = useLocalStorage<number>('feedScroll', 0);
  const listRef = useRef<FlatList<any> | null>(null);

  const handlePress = (item: any) => {
    // Navega a Post y pasa el item como JSON en params (simplificado)
    router.push({ pathname: '/(tabs)/user/post', params: { item: JSON.stringify(item) } });
  };

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = e.nativeEvent.contentOffset.y;
    // Guardamos de manera ligera la posición
    setSavedScroll(offsetY);
  }, [setSavedScroll]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feed</Text>
      <FlatList
        ref={listRef}
        data={posts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.9} onPress={() => handlePress(item)} style={[styles.card, { width: cardWidth }]}> 
            <Image source={{ uri: item.image }} style={styles.postImage} />
            <View style={styles.cardBody}>
              <View style={styles.userRow}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
                <Text style={styles.user}>{item.user}</Text>
              </View>
              <Text numberOfLines={2} style={styles.caption}>{item.caption}</Text>
            </View>
          </TouchableOpacity>
        )
      
      }
      ListFooterComponent={
          <View style={styles.logoutContainer}>
            <Button title="Log Out" onPress={handleLogout} color="red" />
          </View>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8EDEB' },
  title: { fontSize: 22, fontWeight: '700', padding: 16, color: '#7B3F3F' },
  listContent: { paddingHorizontal: 12, paddingBottom: 30 },
  row: { justifyContent: 'space-between', marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10 },
  postImage: { width: '100%', height: 160 },
  cardBody: { padding: 10 },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  avatar: { width: 36, height: 36, borderRadius: 18, marginRight: 8 },
  user: { fontWeight: '600', color: '#333' },
  caption: { color: '#666', fontSize: 13 },
  logoutContainer: {
    marginVertical: 20,
    marginHorizontal: 40,
  },
});