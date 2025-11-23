import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  TextInput,
  Animated,
  Easing,
} from "react-native";
import { AudioManager } from "./AudioManager"; // Sử dụng AudioManager đã tạo
import Icon from "react-native-vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import Toast from 'react-native-toast-message'; // cài thêm thư viện
import AsyncStorage from "@react-native-async-storage/async-storage";

function Home({ navigation }) {
  const [isVisualizerVisible, setIsVisualizerVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [playlist, setPlaylist] = useState([]);
  const [playingSong, setPlayingSong] = useState(null);
  const visualizerHeight = useRef(new Animated.Value(100)).current;
  const [message, setMessage] = useState('');

   // Hàm khởi động visualizer
   const animateVisualizer = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(visualizerHeight, {
          toValue: 300,
          duration: 400,
          easing: Easing.linear,
          useNativeDriver: false,
        }),
        Animated.timing(visualizerHeight, {
          toValue: 100,
          duration: 400,
          easing: Easing.linear,
          useNativeDriver: false,
        }),
      ])
    ).start();
  };

  useEffect(() => {
    if (isVisualizerVisible) {
      animateVisualizer();
    } else {
      visualizerHeight.setValue(100);
    }
  }, [isVisualizerVisible]);

  const songs = [
    {
      id: "1",
      title: "No hip no hop",
      artist: "Bensound",
      author: "Benjamin Tissot",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-spotlight.mp3?alt=media&token=e1d600dc-4bf3-4cb5-a27e-495af0503ccf",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/marcus-thumbX2.webp?alt=media&token=48fa82c1-afa9-41dd-91e7-442c17496d13",
    },
    {
      id: "2",
      title: "Hit motion",
      artist: "Bensound",
      author: "Bensound",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-hittingmotion.mp3?alt=media&token=36815e1b-6b55-432b-8a3c-096d41a27f48",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/twinsmusic-retro-thumbX2.webp?alt=media&token=43f8243d-207f-46ab-884e-4d659e8418f7",
    },
    {
      id: "3",
      title: "Moving way up",
      artist: "Bensound",
      author: "Bensound",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-movingwayup.mp3?alt=media&token=4c0452e6-ca95-4825-9939-09b5e2637df5",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/neptune-thumbX2.webp?alt=media&token=e1a3d213-6685-480a-a552-79013cfb6709",
    },
    {
      id: "4",
      title: "Spotlight",
      artist: "Bensound",
      author: "Bensound",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-spotlight.mp3?alt=media&token=5637ef7e-2729-4023-aa4d-c64803f16dc5",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/yari2-thumbX2.webp?alt=media&token=f813eddb-d784-458b-b5e1-ccf90b1103f7",
    },
    {
      id: "5",
      title: "A time to song",
      artist: "Bensound",
      author: "Bensound",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-atimeforcourage.mp3?alt=media&token=b7d5f1e2-5a9d-417f-bb49-4584f529abeb",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/rogergabalda-gleamingshadows-thumbX2.webp?alt=media&token=094aec75-c2fc-4628-9ca6-86bc4209709e",
    },
    {
      id: "6",
      title: "Bow and Arrow",
      artist: "MedeAnalytics",
      author: "MedeAnalytics",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-bowandarrow.mp3?alt=media&token=862097f3-a7b7-4eaa-be1c-fb5f1ee7c16b",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/sashalouisleger-longing-thumbX2.webp?alt=media&token=72db38cc-7dc5-4a4e-b839-61324bcf080f",
    },
    {
      id: "7",
      title: "Pulse Of Time",
      artist: "Bensound",
      author: "Bensound",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-pulseoftime.mp3?alt=media&token=41b23f2a-a774-40e1-b363-22f4e7b22ab0",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/benjaminlazzarus-grey-thumbX2.webp?alt=media&token=4fed4662-1aae-4ab2-9dea-f9de6957e825",
    },
    {
      id: "8",
      title: "Rebel Kind",
      artist: "The Rebels",
      author: "The Rebels",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-rebelsofourownkind.mp3?alt=media&token=ea04558d-0787-4bf1-800f-97147340c14b",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/benjaminlazzarus-theone-thumbX2.webp?alt=media&token=fea88e3a-0926-4118-8f97-6e112ab36949",
    },
    {
      id: "9",
      title: "Longling",
      artist: "Van Stee",
      author: "Van Stee",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-longing.mp3?alt=media&token=98be807d-c93e-4299-9505-d1828a70da2d",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/vanstee-1-thumbX2.jpg?alt=media&token=478e9132-5c68-4f7f-9e47-411a5c3d0db9",
    },
    {
      id: "10",
      title: "Back to the future",
      artist: "Kevin MacLeod",
      author: "Kevin MacLeod",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/bensound-backtothefuture.mp3?alt=media&token=cf1d5805-c454-4042-9359-02cdde55bbb6",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/veaced-cinema-thumbX2.webp?alt=media&token=1090aa23-350f-4a7a-a66b-03fdc2195823",
    },
     {
      id: "11",
      title: "Thủy Triều",
      artist: "Quang Hùng MasterD",
      author: "Quang Hùng MasterD",
      genre: "Pop",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2FThuyTrieu.mp3?alt=media&token=5312c286-5595-49e5-ab19-11fd2e138798",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2Fthuytrieu.jpg?alt=media&token=349c788d-f4ad-4654-a848-4d13813ede12",
    },
    {
      id: "12",
      title: "Cô Phòng",
      artist: "Hồ Quang Hiếu",
      author: "Huỳnh Văn",
      genre: "Pop Ballad",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2FCoPhong.mp3?alt=media&token=ed3d5641-d97d-493e-939a-8cd8c1e815bd",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2FCophong.jpg?alt=media&token=64f4947c-906b-4ad1-a960-f6650aa6239b",
    },
    {
      id: "13",
      title: "khóa Ly Biệt",
      artist: "Anh Tú",
      author: "Phạm Tuyên",
      genre: "Pop Ballad",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2FKhoaLyBiet.mp3?alt=media&token=dec32d38-32d9-40c1-afef-b159e34b3232",
      cover: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2FKhoaLybiet.jpg?alt=media&token=801a304c-12d7-470f-bb92-f221f7babeca",
    },
    {
      id: "14",
      title: "Không Thể Say",
      artist: "HIEUTHUHAI",
      author: "HIEUTHUHAI",
      genre: "Rap/Hip Hop",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2FKhong%20the%20say.mp3?alt=media&token=90797eca-4732-439f-87d1-2ffa6ecbee3e",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2Fkhongthesay.jpg?alt=media&token=124a0deb-212e-42bd-bfd4-748e3a4f5d41",
    },
    {
      id: "15",
      title: "Sao Hạng A",
      artist: "HIEUTHUHAI",
      author: "HIEUTHUHAI,DUONG DOMIC",
      genre: "Rap/Hip Hop",
      uri: "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2FSao%20h%E1%BA%A1ng%20A.mp3?alt=media&token=993d41d2-6e2a-4f99-a676-8e3a41bcea03",
      cover:
        "https://firebasestorage.googleapis.com/v0/b/thuchanhlaptrinha.appspot.com/o/song.mp3%2Fsaohanga.jpg?alt=media&token=c23b441a-c365-4045-95f5-ac2bae1013bd",
    },
  ];
  const loadPlaylist = async () => {
    try {
      const savedPlaylist = await AsyncStorage.getItem('playlist');
      if (savedPlaylist) {
        setPlaylist(JSON.parse(savedPlaylist));
      }
    } catch (error) {
      console.error("Failed to load playlist:", error);
      Toast.show({
        type: 'error',
        position: 'top',
        text1: 'Có lỗi xảy ra',
        text2: 'Không thể tải playlist từ bộ nhớ.',
        visibilityTime: 3000,
        autoHide: true,
        topOffset: 50,
      });
    }
  };
  
  // Hàm lưu playlist vào AsyncStorage
  const savePlaylist = async (updatedPlaylist) => {
    try {
      await AsyncStorage.setItem('playlist', JSON.stringify(updatedPlaylist));
      setPlaylist(updatedPlaylist);
    } catch (error) {
      console.error("Failed to save playlist:", error);
    }
  };

  // Tạo playlist mới
  const createNewPlaylist = () => {
    if (newPlaylistName.trim() === "") {
      Alert.alert("Lỗi", "Tên playlist không thể trống!");
      return;
    }

    const newPlaylist = {
      id: Date.now().toString(),
      name: newPlaylistName,
      songs: [],
    };

    const updatedPlaylists = [...playlist, newPlaylist];
    savePlaylist(updatedPlaylists); // Lưu vào AsyncStorage

    Toast.show({
      type: 'success',
      position: 'top',
      text1: 'Tạo playlist thành công!',
      text2: `Playlist "${newPlaylistName}" đã được tạo.`,
      visibilityTime: 3000,
      autoHide: true,
      topOffset: 50,
    });

    setNewPlaylistName("");
    setShowCreateModal(false); // Đóng modal
  };
  const renderPlaylistItem = ({ item }) => (
    <View style={styles.playlistItem}>
      <Text style={styles.playlistName}>{item.name}</Text>
      <TouchableOpacity
        onPress={() => {
          // Điều hướng đến màn hình Playlist để hiển thị các bài hát trong playlist này
          navigation.navigate("PlaylistScreen", { playlist: item });
        }}
      >
        <Icon name="arrow-forward" size={20} color="#05999E" />
      </TouchableOpacity>
    </View>
  );


  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const playSound = async (index) => {
    const song = filteredSongs[index];
    setPlayingSong(song);

    try {
      await AudioManager.playSong(song, (status) => {
        if (status.didJustFinish) {
          setPlayingSong(null);
        }
      });

      navigation.navigate('PlayerScreen', {
        song: song,
        songs: filteredSongs,
        currentIndex: index,
      });
    } catch (error) {
      console.error("Error playing song:", error);
    }
  };

  const addToPlaylist = (song) => {
    if (!playlist.find((track) => track.id === song.id)) {
      const updatedPlaylist = [...playlist, song];
      setPlaylist(updatedPlaylist);
      savePlaylist(updatedPlaylist); // Lưu lại playlist vào AsyncStorage
  
      Toast.show({
        type: 'success',
        position: 'top',
        text1: 'Bài hát đã được thêm!',
        text2: `${song.title} đã được thêm vào playlist của bạn.`,
        visibilityTime: 3000,
        autoHide: true,
        topOffset: 50,
      });
    } else {
      Toast.show({
        type: 'info',
        position: 'top',
        text1: 'Bài hát đã có trong playlist!',
        text2: `${song.title} đã có trong playlist của bạn.`,
        visibilityTime: 3000,
        autoHide: true,
        topOffset: 50,
      });
    }
  };
  

  const renderSongItem = ({ item }) => (
    <View style={styles.songContainer}>
      <Image source={{ uri: item.cover }} style={styles.coverImage} />
      <View style={styles.songDetails}>
        <Text style={styles.songTitle}>{item.title}</Text>
        <Text style={styles.artistText}>{item.artist}</Text>
      </View>
      <TouchableOpacity onPress={() => playSound(item)}>
        <Icon name="play-arrow" size={30} color="#1DB954" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => removeFromPlaylist(item)}>
        <Icon name="delete" size={30} color="#ff4d4d" />
      </TouchableOpacity>
  
      {/* Thêm bài hát vào playlist */}
      {playlist.length > 0 && playlist.map((p) => (
        <TouchableOpacity
          key={p.id}
          style={styles.addButton}
          onPress={() => addToPlaylist(item, p.id)}
        >
          <Icon name="add" size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add to {p.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
  
  return (
    <LinearGradient colors={["#CBE7E3", "#05999E"]} style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.headerText}>Spotify Fake Demo</Text>
      </View>
  
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#ccc" style={styles.searchIcon} />
        <TextInput
          placeholder="Search songs..."
          placeholderTextColor="#ccc"
          style={styles.searchInput}
          onChangeText={setSearchQuery}
          value={searchQuery}
        />
      </View>
  
      <FlatList
        data={filteredSongs}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.songContainer}>
            <Image source={{ uri: item.cover }} style={styles.coverImage} />
            <View style={styles.songDetails}>
              <Text style={styles.songTitle}>{item.title}</Text>
              <Text style={styles.artistText}>{item.artist}</Text>
              <Text style={styles.artistText}>{item.author}</Text>
              <Text style={styles.artistText}>{item.genre}</Text>
            </View>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.playButton}
                onPress={() => playSound(index)}
              >
                <Icon name="play-circle" size={20} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => addToPlaylist(item)}
              >
                <Icon name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={true}
      />
  
      {playingSong && (
        <TouchableOpacity
          style={styles.playingBar}
          onPress={() => {
            const currentIndex = filteredSongs.findIndex(
              (s) => s.id === playingSong.id
            );
            navigation.navigate("PlayerScreen", {
              song: playingSong,
              songs: filteredSongs,
              currentIndex: currentIndex,
            });
          }}
        >
          <Image
            source={{ uri: playingSong.cover }}
            style={styles.playingBarImage}
          />
          <View style={styles.playingBarText}>
            <Text style={styles.playingBarTitle}>{playingSong.title}</Text>
            <Text style={styles.playingBarArtist}>{playingSong.artist}</Text>
          </View>
          <Icon name="pause" size={24} color="#fff" />
        </TouchableOpacity>
      )}
  
      {/* Footer Navigation */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate("Home")}
        >
          <Icon name="home" size={30} color="#fff" />
          <Text style={styles.iconText}>Home</Text>
        </TouchableOpacity>
  
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate("FavoriteSongsScreen")}
        >
          <Icon name="star" size={30} color="#FFD700" />
          <Text style={styles.iconText}>Favorites</Text>
        </TouchableOpacity>
  
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate("PlaylistScreen", { playlist })} // Truyền playlist
        >
          <Icon name="queue-music" size={30} color="#fff" />
          <Text style={styles.iconText}>Playlist</Text>
        </TouchableOpacity>
  
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate("Logout")}
        >
          <Icon name="account-circle" size={30} color="#fff" />
          <Text style={styles.iconText}>Account</Text>
        </TouchableOpacity>
      </View>
  
      {/* Toast component */}
      <Toast />
    </LinearGradient>
  );
        }  

const styles = StyleSheet.create({
  container: {
    flex: 1, // Changed from 10 to 1 to allow the layout to fill the screen
    padding: 20,
  },
  titleContainer: {
    marginBottom: 10,
    padding: 10,
  },
  headerText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  logo: {
    width: 30,
    height: 30,
  },
  iconButton: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 10,

  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 5,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 8,
    color: "#000",
  },
  songContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  coverImage: {
    width: 100,
    height: 100,
    borderRadius: 5,
    marginRight: 10,
  },
  songDetails: {
    flex: 1,
    justifyContent: "center",
  },
  songTitle: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
  artistText: {
    fontSize: 16,
    color: "#bbb",
  },

  playButton: {
    marginBottom: 10,
    padding: 5,
    backgroundColor: "#4CAF50", // A green play button
    borderRadius: 50,
    marginTop: 5,
    width: 50,
    alignItems: "center",
    marginHorizontal: 5,
  },
  addButton: {
    padding: 5,
    backgroundColor: "#FF5722", // A red add button
    borderRadius: 50,
    marginTop: 5,
    width: 50,
    alignItems: "center",
    marginHorizontal: 5,
  },
  playingBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  playingBarImage: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 10,
  },
  playingBarText: {
    flex: 1,
  },
  playingBarTitle: {
    fontSize: 16,
    color: "#fff",
  },
  playingBarArtist: {
    fontSize: 14,
    color: "#bbb",
  },
  iconText: {
    color: "#fff",
    fontSize: 12,
    textAlign: "center",
  },
});
export default Home;
