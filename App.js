import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Login from './Login';
import Register from './Register';
import Home from './Home';
import Logout from './Logout';
import PlayerScreen from './PlayerScreen';
import PlaylistScreen from './PlaylistScreen';
import FavoriteSongsScreen from './FavoriteSongsScreen'; // Màn hình hiển thị các bài hát yêu thích

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#191414',
          },
          headerTintColor: '#FFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ headerShown: false }}
          
        />
        <Stack.Screen
          name="Home"
          component={Home}
          options={{
            title: 'Home',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Logout"
          component={Logout}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PlayerScreen"
          component={PlayerScreen}
          options={{
            title: 'Now Playing',
            headerShown: false, 
          }}
        />
        <Stack.Screen
          name="PlaylistScreen"
          component={PlaylistScreen}
          options={{
            title: 'My Playlist',
          }}
        />
        <Stack.Screen
          name="FavoriteSongsScreen"
          component={FavoriteSongsScreen}
          options={{
            title: 'Favorite Songs',
            headerShown: false, 
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
