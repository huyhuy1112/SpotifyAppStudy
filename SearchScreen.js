import React, { useState } from 'react';
import { View, TextInput, FlatList, Text, TouchableOpacity } from 'react-native';
import firestore from '@react-native-firebase/firestore';

function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);

  const searchSongs = async (query) => {
    if (query.length > 0) {
      const songsSnapshot = await firestore()
        .collection('songs')
        .where('title', '>=', query)
        .get();
      setResults(songsSnapshot.docs.map(doc => doc.data()));
    } else {
      setResults([]);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Tìm kiếm bài hát..."
        value={searchQuery}
        onChangeText={(text) => {
          setSearchQuery(text);
          searchSongs(text);
        }}
        style={{
          borderBottomWidth: 1,
          borderBottomColor: '#ccc',
          padding: 10,
        }}
      />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('Player', { song: item })}>
            <Text style={{ padding: 10 }}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

export default SearchScreen;

 /*const songs = [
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
  ];*/