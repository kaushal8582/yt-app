/**
 * @format
 */

import React, { useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DrawerProvider } from './src/context/DrawerContext';
import Home from './src/screen/Home';
import VideoDetails from './src/screen/VideoDetails';
import VideoTagsExtractor from './src/screen/VideoTagsExtractor';
import ThumbnailDownloader from './src/screen/ThumbnailDownloader';
import KeywordSuggestion from './src/screen/KeywordSuggestion';
import AIHashtagGenerator from './src/screen/AIHashtagGenerator';
import AITagsGenerator from './src/screen/AITagsGenerator';
import CompareVideos from './src/screen/CompareVideos';
import ChannelAnalyzer from './src/screen/ChannelAnalyzer';
import HistoryScreen from './src/screen/History';
import SettingsScreen from './src/screen/Settings';
import AboutScreen from './src/screen/About';

const Stack = createNativeStackNavigator();

function App() {
  const navigationRef = useRef(null);

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef}>
        <DrawerProvider navigationRef={navigationRef}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="VideoDetails" component={VideoDetails} />
            <Stack.Screen name="VideoTagsExtractor" component={VideoTagsExtractor} />
            <Stack.Screen name="ThumbnailDownloader" component={ThumbnailDownloader} />
            <Stack.Screen name="KeywordSuggestion" component={KeywordSuggestion} />
            <Stack.Screen name="AIHashtagGenerator" component={AIHashtagGenerator} />
            <Stack.Screen name="AITagsGenerator" component={AITagsGenerator} />
            <Stack.Screen name="CompareVideos" component={CompareVideos} />
            <Stack.Screen name="ChannelAnalyzer" component={ChannelAnalyzer} />
            <Stack.Screen name="History" component={HistoryScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="About" component={AboutScreen} />
          </Stack.Navigator>
        </DrawerProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
