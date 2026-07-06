import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {WebView} from 'react-native-webview';

// embed.st serves the full player page only to mobile UAs.
// A desktop UA gets a stripped skeleton with no stream data.
// Mobile Chrome without '; wv' works correctly.
const MOBILE_UA =
  'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';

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
        userAgent={MOBILE_UA}
        allowsFullscreenVideo
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        injectedJavaScriptBeforeContentLoaded={`
          (function() {
            // Strip sandbox attribute whenever set via setAttribute
            var origSet = Element.prototype.setAttribute;
            Element.prototype.setAttribute = function(name, value) {
              if (name === 'sandbox') return;
              return origSet.apply(this, arguments);
            };
            // Also intercept createElement to patch iframes at creation time
            var origCreate = document.createElement.bind(document);
            document.createElement = function(tag) {
              var el = origCreate(tag);
              if (tag.toLowerCase() === 'iframe') {
                Object.defineProperty(el, 'sandbox', {
                  get: function() { return { toString: function() { return ''; } }; },
                  set: function() {},
                  configurable: true
                });
              }
              return el;
            };
          })();
          true;
        `}
        javaScriptEnabled
        domStorageEnabled
        mixedContentMode="always"
        originWhitelist={['*']}

      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#000'},
  back: {color: '#888', fontSize: 15, padding: 16, position: 'absolute', zIndex: 10},
  player: {flex: 1},
});
