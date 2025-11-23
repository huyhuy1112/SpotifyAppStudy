import { Audio } from 'expo-av';

let currentSound = null;
let currentSong = null;

export const AudioManager = {
  async playSong(song, onPlaybackStatusUpdate) {
    if (currentSound) {
      await currentSound.unloadAsync();
      currentSound = null;
    }

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: song.uri },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );
      currentSound = sound;
      currentSong = song;
      return sound;
    } catch (error) {
      console.error("Error playing sound:", error);
    }
  },

  async pause() {
    if (currentSound) {
      await currentSound.pauseAsync();
    }
  },

  async resume() {
    if (currentSound) {
      await currentSound.playAsync();
    }
  },

  async stop() {
    if (currentSound) {
      await currentSound.unloadAsync();
      currentSound = null;
      currentSong = null;
    }
  },

  getCurrentSong() {
    return currentSong;
  },

  getCurrentSound() {
    return currentSound;
  },
};
