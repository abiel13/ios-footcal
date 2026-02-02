import { View, Text, Platform, BackHandler } from 'react-native'
import React, { useRef } from 'react'
import {WebView}
 from 'react-native-webview'
import { SafeAreaView } from 'react-native-safe-area-context';


const HomeScreen = () => {
 const webRef = useRef<WebView>(null);

  // Android: handle hardware back button to go back inside the WebView
  React.useEffect(() => {
    if (Platform.OS !== "android") return;

    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      // Try go back in the webview first; if it can’t, allow app to close
      webRef.current?.goBack();
      return true;
    });

    return () => sub.remove();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
      <WebView
        ref={webRef}
        source={{ uri: "https://fotocal.app/" }}
        startInLoadingState
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        setSupportMultipleWindows={false}
      />
    </SafeAreaView>
  )
}

export default HomeScreen