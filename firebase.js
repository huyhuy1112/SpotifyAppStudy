import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore, doc, setDoc, collection, addDoc, getDocs, query, where, orderBy } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDYZCa7SiEGVzyXmozkqtmRoLdK5OTVRgQ",
  authDomain: "thuchanhlaptrinha.firebaseapp.com",
  projectId: "thuchanhlaptrinha",
  storageBucket: "thuchanhlaptrinha.appspot.com",
  messagingSenderId: "318376582020",
  appId: "1:318376582020:web:f37b759860f2f7e40c5bd1",
  measurementId: "G-66Q88VW81S"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage for persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Firestore
export const firestore = getFirestore(app);

/**
 * Handle user login with email and password
 */
export const handleLogin = async (email, password, navigation, setErrorMessage) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userInfo = {
      email: user.email,
    };

    navigation.navigate('Home', { user: userInfo });
  } catch (error) {
    setErrorMessage(error.message);
    console.error("Login error:", error);
  }
};

/**
 * Handle user registration with email and password
 */
export const handleRegister = async (email, password, confirmPassword, navigation, setErrorMessage) => {
  if (password !== confirmPassword) {
    setErrorMessage('Passwords do not match');
    return;
  }
  
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(firestore, "users", user.uid), {
      email: user.email,
      createdAt: new Date(),
    });

    setErrorMessage('');
    navigation.navigate('Login');
  } catch (error) {
    setErrorMessage(error.message);
    console.error("Registration error:", error);
  }
};

/**
 * Handle user logout
 */
export const handleLogout = async (navigation, setErrorMessage) => {
  try {
    await signOut(auth);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  } catch (error) {
    setErrorMessage(error.message);
    console.error("Logout error:", error);
  }
};

/**
 * Save user rating for a song
 * @param {string} userId - ID của người dùng đánh giá
 * @param {string} songId - ID của bài hát được đánh giá
 * @param {number} rating - Số sao đánh giá (1-5)
 */
export const saveRating = async (userId, songId, rating, setErrorMessage) => {
  try {
    await addDoc(collection(firestore, "ratings"), {
      userId: userId,
      songId: songId,
      rating: rating,
      timestamp: new Date()
    });
    setErrorMessage(''); // Clear any error message
    console.log("Rating saved successfully");
  } catch (error) {
    setErrorMessage("Failed to save rating");
    console.error("Error saving rating:", error);
  }
};

/**
 * Get list of favorite songs based on rating
 * @param {number} minRating - Minimum rating threshold (e.g., 4)
 * @returns {Promise<Array>} - List of favorite songs with ratings and song IDs
 */
export const getFavoriteSongs = async (minRating = 4) => {
  try {
    const favoriteSongs = [];
    const q = query(
      collection(firestore, "ratings"),
      where("rating", ">=", minRating),
      orderBy("rating", "desc")
    );

    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      favoriteSongs.push(doc.data());
    });

    console.log("Favorite songs:", favoriteSongs); // Kiểm tra dữ liệu
    return favoriteSongs;
  } catch (error) {
    console.error("Error fetching favorite songs:", error);
    return [];
  }
};

/**
 * Get average rating for a song
 * @param {string} songId - ID của bài hát
 * @returns {Promise<number>} - Giá trị đánh giá trung bình
 */
export const getAverageRating = async (songId, setErrorMessage) => {
  try {
    const q = query(collection(firestore, "ratings"), where("songId", "==", songId));
    const querySnapshot = await getDocs(q);

    let total = 0;
    let count = 0;
    querySnapshot.forEach((doc) => {
      total += doc.data().rating;
      count++;
    });

    const averageRating = count ? (total / count) : 0;
    console.log(`Average rating for song ${songId}:`, averageRating);
    return averageRating;
  } catch (error) {
    setErrorMessage("Failed to fetch ratings");
    console.error("Error fetching ratings:", error);
    return 0;
  }
};
