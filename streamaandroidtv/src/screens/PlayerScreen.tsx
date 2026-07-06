import React from 'react';
import {View, Text, StyleSheet, Alert} from 'react-native';
import {WebView} from 'react-native-webview';

const DESKTOP_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

export default function PlayerScreen({route, navigation}: any) {
  const {embedUrl} = route.params;

  return (
    <View style={styles.root}>
      <Text style={styles.back} onPress={() => navigation.goBack()}>
        ← Back
      </Text>
      <WebView
        source={{uri: embedUrl}}
        style={styles.player}
        userAgent={DESKTOP_UA}
        allowsFullscreenVideo
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        javaScriptEnabled
        domStorageEnabled
        mixedContentMode="always"
        originWhitelist={['*']}
        injectedJavaScriptBeforeContentLoaded={`
          window.ReactNativeWebView.postMessage('UA:' + navigator.userAgent);
          true;
        `}
        onMessage={e => Alert.alert('navigator.userAgent', e.nativeEvent.data)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#000'},
  back: {color: '#888', fontSize: 15, padding: 16, position: 'absolute', zIndex: 10},
  player: {flex: 1},
});
