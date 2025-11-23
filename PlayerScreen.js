import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Image } from 'react-native';
import Slider from '@react-native-community/slider';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AudioManager } from './AudioManager';
import { saveRating, getAverageRating } from './firebase'; // Import các hàm đánh giá từ firebase.js

function PlayerScreen({ route, navigation }) {
  const { song, songs, currentIndex } = route.params;
  const [isPlaying, setIsPlaying] = useState(false);
  const [positionMillis, setPositionMillis] = useState(0);
  const [durationMillis, setDurationMillis] = useState(0);
  const [currentSongIndex, setCurrentSongIndex] = useState(currentIndex);
  const [rating, setRating] = useState(0); // Đánh giá của người dùng
  const [averageRating, setAverageRating] = useState(null); // Đánh giá trung bình
  const [errorMessage, setErrorMessage] = useState('');
  const animatedValue = useState(new Animated.Value(0))[0];

  useEffect(() => {
    playSound(songs[currentSongIndex]);
    fetchAverageRating(); // Lấy đánh giá trung bình khi vào màn hình

    return () => {
      AudioManager.stop(); // Dừng và giải phóng tài nguyên khi thoát khỏi màn hình
    };
  }, [currentSongIndex]);

  const playSound = async (song) => {
    try {
      await AudioManager.playSong(song, onPlaybackStatusUpdate);
      setIsPlaying(true);

      Animated.loop(
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 10000,
          useNativeDriver: true,
        })
      ).start();
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  };

  const onPlaybackStatusUpdate = (status) => {
    if (status.isLoaded) {
      setDurationMillis(status.durationMillis || 0);
      setPositionMillis(status.positionMillis || 0);

      if (status.didJustFinish) {
        nextSong(); // Chuyển sang bài tiếp theo khi kết thúc
      }
    }
  };

  const pauseSound = async () => {
    await AudioManager.pause();
    setIsPlaying(false);
  };

  const resumeSound = async () => {
    await AudioManager.resume();
    setIsPlaying(true);
  };

  const nextSong = () => {
    const nextIndex = (currentSongIndex + 1) % songs.length;
    setCurrentSongIndex(nextIndex);
  };

  const previousSong = () => {
    const prevIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    setCurrentSongIndex(prevIndex);
  };

  const seekToPosition = async (value) => {
    const newPosition = value * durationMillis;
    await AudioManager.getCurrentSound()?.setPositionAsync(newPosition);
  };

  const formatTime = (millis) => {
    const minutes = Math.floor(millis / 60000);
    const seconds = Math.floor((millis % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleRating = async (ratingValue) => {
    setRating(ratingValue);
    await saveRating("userId_example", songs[currentSongIndex].id, ratingValue, setErrorMessage); // Thay "userId_example" bằng ID người dùng thực tế
    fetchAverageRating(); // Cập nhật đánh giá trung bình sau khi đánh giá
  };

  const fetchAverageRating = async () => {
    const avgRating = await getAverageRating(songs[currentSongIndex].id, setErrorMessage);
    setAverageRating(avgRating);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.homeButton} onPress={() => navigation.navigate('Home')}>
        <Icon name="home" size={30} color="#fff" />
      </TouchableOpacity>

      <Animated.Image
        source={{ uri: songs[currentSongIndex].cover }}
        style={[
          styles.coverImage,
          {
            transform: [
              {
                rotate: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0deg', '360deg'],
                }),
              },
            ],
          },
        ]}
      />

<View style={styles.mainContainer}>
  <View style={styles.leftSide}>
    <Text style={styles.songTitle}>{songs[currentSongIndex].title}</Text>
    <Text style={styles.artistText}>{songs[currentSongIndex].artist}</Text>
  </View>
  
  <View style={styles.rightSide}>
    <Text style={styles.authorText}>{songs[currentSongIndex].author}</Text>
    <Text style={styles.genreText}>{songs[currentSongIndex].genre}</Text>
  </View>
</View>


      
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={1}
        value={durationMillis ? positionMillis / durationMillis : 0}
        onSlidingComplete={seekToPosition}
        minimumTrackTintColor="#1DB954"
        maximumTrackTintColor="#888"
        thumbTintColor="#1DB954"
      />

      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatTime(positionMillis)}</Text>
        <Text style={styles.timeText}>{formatTime(durationMillis)}</Text>
      </View>

      <View style={styles.controlsContainer}>
        <TouchableOpacity onPress={previousSong}>
          <Icon name="skip-previous" size={50} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={isPlaying ? pauseSound : resumeSound}>
          <Icon name={isPlaying ? "pause" : "play-arrow"} size={60} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={nextSong}>
          <Icon name="skip-next" size={50} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* UI đánh giá sao */}
      <View style={styles.ratingContainer}>
        <Text style={styles.ratingText}>Rate this song:</Text>
        <View style={styles.starsContainer}>
          {[1, 2, 3, 4, 5].map((value) => (
            <TouchableOpacity key={value} onPress={() => handleRating(value)}>
              <Icon name="star" size={30} color={rating >= value ? "#FFD700" : "#888"} />
            </TouchableOpacity>
          ))}
        </View>
        {averageRating !== null && (
          <Text style={styles.averageRatingText}>Average Rating: {averageRating.toFixed(1)}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  mainContainer: {
    flexDirection: 'row', // Chia màn hình theo chiều ngang
    justifyContent: 'space-between', // Căn chỉnh đều giữa các phần tử
    paddingHorizontal: 20, // Thêm padding ngang cho container
    alignItems: 'flex-start', // Căn chỉnh phần tử theo chiều dọc từ trên xuống
    width: '100%', // Đảm bảo chiều rộng của container chiếm toàn bộ màn hình
  },
  homeButton: {
    position: 'absolute',
    top: 40,
    left: 20,
  },
  coverImage: {
    width: 250,
    height: 250,
    borderRadius: 125,
    marginBottom: 30,
  },
  songTitle: {
    fontSize: 14, // Tăng kích thước chữ để dễ đọc hơn
    color: '#FFF',
    marginBottom: 10, // Giảm khoảng cách dưới
    textAlign: 'center',
    fontWeight: 'bold', // Làm chữ đậm cho tiêu đề
    
  },
  artistText: {
    fontSize: 14, // Cỡ chữ nhỏ hơn một chút so với tiêu đề
    color: '#FFF',
    marginBottom: 10, // Giảm khoảng cách giữa các dòng
    textAlign: 'center',
    fontStyle: 'italic', // Chữ nghiêng cho tên nghệ sĩ
  },
  authorText: {
    fontSize: 14,
    color: '#FFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  genreText: {
    fontSize: 14,
    color: '#FFF',
    marginBottom: 10, // Giữ khoảng cách dưới lớn hơn một chút
    textAlign: 'center',
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: 20,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
  },
  timeText: {
    color: '#FFF',
    fontSize: 14,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
    marginTop: 30,
  },
  ratingContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 18,
    color: '#FFF',
    marginBottom: 10,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  averageRatingText: {
    fontSize: 16,
    color: '#FFF',
    marginTop: 10,
  },
});

export default PlayerScreen;
