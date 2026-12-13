import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Ubuntu_700Bold} from '@expo-google-fonts/ubuntu';
import {Roboto_400Regular, Roboto_500Medium, useFonts} from '@expo-google-fonts/roboto';
import Routes from './src/routes';
export default function App() {
  const [fontLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Ubuntu_700Bold,
  })

  if (!fontLoaded) {
    return (
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Routes/>
    </>
  );
}