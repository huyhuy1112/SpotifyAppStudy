import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { firestore } from './firebase';
import { collection, getDocs } from 'firebase/firestore';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';

const FavoriteSongsScreen = ({ navigation }) => {
  const [favoriteSongs, setFavoriteSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch songs with ratings from Firebase
  const fetchTopRatedSongs = async () => {
    try {
      setLoading(true);

      const songsRef = collection(firestore, 'songs');
      const songsSnapshot = await getDocs(songsRef);
      const songs = songsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

      const ratingsRef = collection(firestore, 'ratings');
      const ratingsSnapshot = await getDocs(ratingsRef);
      const ratings = ratingsSnapshot.docs.map((doc) => doc.data());

      const songsWithRatings = songs.map((song) => {
        const songRatings = ratings.filter((rating) => rating.songId === song.id);
        const averageRating = songRatings.length
          ? songRatings.reduce((sum, r) => sum + r.rating, 0) / songRatings.length
          : 0;
        return { ...song, averageRating };
      });

      const topSongs = songsWithRatings
        .sort((a, b) => b.averageRating - a.averageRating)
        .slice(0, 10);

      setFavoriteSongs(topSongs);
    } catch (error) {
      console.error('Error fetching songs and ratings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopRatedSongs();
  }, []);

  const renderSong = ({ item, index }) => (
    <TouchableOpacity
      style={styles.songContainer}
      onPress={() =>
        navigation.navigate('PlayerScreen', {
          song: item,
          songs: favoriteSongs,
          currentIndex: index, // Truyền index của bài hát
        })
      }
    >
      <Image source={{ uri: item.cover }} style={styles.coverImage} />
      <View style={styles.songDetails}>
        {/* Hiển thị thứ tự bài hát */}
        <Text style={styles.songTitle}>
          {index + 1}. {item.title}
        </Text>
        <Text style={styles.songArtist}>Artist: {item.artist}</Text>
        <Text style={styles.songRating}>Rating: {item.averageRating.toFixed(1)}</Text>
      </View>
    </TouchableOpacity>
  );
  

  return (
    <LinearGradient colors={['#A7E8A1', '#60C879']} style={styles.container}>
      {/* Header with Home Button */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.homeButton}>
          <Icon name="home" size={30} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Top 5 Favorite Songs</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FFF" />
      ) : (
        <FlatList
          data={favoriteSongs}
          keyExtractor={(item) => item.id}
          renderItem={renderSong}
          ListEmptyComponent={<Text style={styles.emptyText}>No favorite songs found.</Text>}
        />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  homeButton: {
    marginRight: 15,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    flex: 1, // Center align the text
  },
  songContainer: {
    flexDirection: 'row',
    backgroundColor: '#E8F5E9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  coverImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 15,
  },
  songDetails: {
    flex: 1,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#388E3C',
  },
  songArtist: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  songRating: {
    fontSize: 14,
    color: '#1B5E20',
    marginTop: 5,
  },
  emptyText: {
    color: '#FFF',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});

export default FavoriteSongsScreen;
