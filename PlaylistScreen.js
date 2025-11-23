import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, Image, TextInput, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';

function PlaylistScreen({ route, navigation }) {
  const { playlist: initialPlaylist } = route.params;
  const [playlist, setPlaylist] = useState(initialPlaylist || []);
  const [playlistName, setPlaylistName] = useState(''); // State to store playlist name
  const [isModalVisible, setIsModalVisible] = useState(false); // Modal visibility state
  const [isPlaylistCreated, setIsPlaylistCreated] = useState(false); // Flag to track if playlist is created

  // Function to create a new playlist
  const createPlaylist = () => {
    if (playlistName.trim() === '') {
      Toast.show({
        type: 'error',
        position: 'center',
        text1: 'Tên Playlist không hợp lệ!',
        text2: 'Vui lòng nhập tên cho playlist.',
        visibilityTime: 3000,
        autoHide: true,
      });
      return;
    }

    // Create a new playlist with the given name
    setPlaylist([]);
    setIsPlaylistCreated(true); // Mark the playlist as created
    setIsModalVisible(false);

    Toast.show({
      type: 'success',
      position: 'center',
      text1: 'Playlist đã được tạo!',
      text2: `Playlist "${playlistName}" đã được tạo thành công.`,
      visibilityTime: 3000,
      autoHide: true,
    });
  };

  const addToPlaylist = (song) => {
    if (!isPlaylistCreated) {
      Toast.show({
        type: 'error',
        position: 'center',
        text1: 'Chưa tạo Playlist!',
        text2: 'Bạn cần tạo một Playlist trước khi thêm bài hát.',
        visibilityTime: 3000,
        autoHide: true,
      });
      return;
    }

    setPlaylist([...playlist, song]); // Add song to the playlist
    Toast.show({
      type: 'success',
      position: 'center',
      text1: 'Bài hát đã được thêm!',
      text2: `${song.title} đã được thêm vào playlist.`,
      visibilityTime: 3000,
      autoHide: true,
    });
  };

  const playSong = (song, index) => {
    navigation.navigate('PlayerScreen', {
      song: song,
      songs: playlist,
      currentIndex: index,
    });
  };

  const removeFromPlaylist = (song) => {
    Alert.alert(
      'Remove Song',
      `Are you sure you want to remove "${song.title}" from your playlist?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            const updatedPlaylist = playlist.filter((track) => track.id !== song.id);
            setPlaylist(updatedPlaylist);
            Toast.show({
              type: 'success',
              position: 'center',
              text1: 'Bài hát đã bị xóa!',
              text2: `${song.title} đã bị xóa khỏi playlist của bạn.`,
              visibilityTime: 3000,
              autoHide: true,
            });
          },
        },
      ]
    );
  };

  const clearPlaylist = () => {
    Alert.alert(
      'Clear Playlist',
      'Are you sure you want to clear your entire playlist?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            setPlaylist([]);
            Toast.show({
              type: 'success',
              position: 'center',
              text1: 'Playlist đã được làm mới!',
              text2: 'Playlist của bạn đã được làm sạch.',
              visibilityTime: 3000,
              autoHide: true,
            });
          },
        },
      ]
    );
  };

  const renderSongItem = ({ item, index }) => (
    <View style={styles.songContainer}>
      <Image source={{ uri: item.cover }} style={styles.coverImage} />
      <View style={styles.songDetails}>
        <Text style={styles.songTitle}>{item.title}</Text>
        <Text style={styles.artistText}>{item.artist}</Text>
      </View>
      <TouchableOpacity onPress={() => playSong(item, index)}>
        <Icon name="play-arrow" size={30} color="#1DB954" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => removeFromPlaylist(item)}>
        <Icon name="delete" size={30} color="#ff4d4d" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Button to open modal for playlist name */}
      {!isPlaylistCreated && (
        <TouchableOpacity style={styles.createButton} onPress={() => setIsModalVisible(true)}>
          <Text style={styles.createText}>Create New Playlist</Text>
        </TouchableOpacity>
      )}

      {/* Modal for entering playlist name */}
      <Modal visible={isModalVisible} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Enter Playlist Name</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter playlist name"
              value={playlistName}
              onChangeText={setPlaylistName}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalButton} onPress={createPlaylist}>
                <Text style={styles.modalButtonText}>Create</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButton} onPress={() => setIsModalVisible(false)}>
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Display the current playlist name */}
      {isPlaylistCreated && <Text style={styles.headerText}>{playlistName}</Text>}

      {playlist.length > 0 ? (
        <>
          <FlatList
            data={playlist}
            renderItem={renderSongItem}
            keyExtractor={(item) => item.id}
          />
          <TouchableOpacity style={styles.clearButton} onPress={clearPlaylist}>
            <Text style={styles.clearText}>Clear Playlist</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.emptyText}>Your playlist is empty.</Text>
      )}

      {/* Add song button (only available after creating a playlist) */}
      {isPlaylistCreated && (
        <TouchableOpacity style={styles.addSongButton} onPress={() => addSongToPlaylist({ id: new Date().getTime(), title: 'New Song', artist: 'Artist', cover: 'https://example.com/cover.jpg' })}>
          <Text style={styles.addSongText}>Add Song to Playlist</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  createButton: {
    backgroundColor: '#1DB954',
    padding: 10,
    marginBottom: 20,
    alignItems: 'center',
    borderRadius: 5,
  },
  createText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  songContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  coverImage: {
    width: 50,
    height: 50,
    borderRadius: 5,
  },
  songDetails: {
    marginLeft: 10,
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  artistText: {
    fontSize: 14,
    color: '#777',
  },
  clearButton: {
    marginTop: 20,
    backgroundColor: '#1DB954',
    padding: 10,
    alignItems: 'center',
    borderRadius: 5,
  },
  clearText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    fontSize: 16,
  },
  addSongButton: {
    backgroundColor: '#1DB954',
    padding: 10,
    marginTop: 20,
    alignItems: 'center',
    borderRadius: 5,
  },
  addSongText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 5,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 15,
  },
  modalInput: {
    width: '100%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: 'row',
  },
  modalButton: {
    marginHorizontal: 5,
    padding: 10,
    backgroundColor: '#1DB954',
    borderRadius: 5,
  },
  modalButtonText: {
    color: '#fff',
  },
};

export default PlaylistScreen;
