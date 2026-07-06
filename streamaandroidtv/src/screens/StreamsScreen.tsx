import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableHighlight,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {fetchStreams} from '../api';

type Stream = {
  streamNo: number;
  language: string;
  hd: boolean;
  viewers: number;
  embedUrl: string;
};

export default function StreamsScreen({route, navigation}: any) {
  const {source, id, title} = route.params;
  const [streams, setStreams] = useState<Stream[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStreams(source, id)
      .then(setStreams)
      .finally(() => setLoading(false));
  }, [source, id]);

  return (
    <View style={styles.root}>
      <Text style={styles.back} onPress={() => navigation.goBack()}>
        ← Back
      </Text>
      <Text style={styles.header} numberOfLines={2}>{title}</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#6c63ff" style={{marginTop: 40}} />
      ) : (
        <FlatList
          data={streams}
          keyExtractor={item => String(item.streamNo)}
          numColumns={3}
          contentContainerStyle={styles.grid}
          renderItem={({item, index}) => (
            <TouchableHighlight
              style={styles.card}
              underlayColor="#1e1e2e"
              hasTVPreferredFocus={index === 0}
              onPress={() =>
                navigation.navigate('Player', {embedUrl: item.embedUrl})
              }>
              <View style={styles.cardInner}>
                <Text style={styles.streamNo}>Stream {item.streamNo}</Text>
                <View style={styles.badges}>
                  <Text style={styles.langBadge}>{item.language}</Text>
                  <Text style={[styles.qualityBadge, item.hd && styles.hdBadge]}>
                    {item.hd ? 'HD' : 'SD'}
                  </Text>
                </View>
                <Text style={styles.viewers}>
                  👥 {item.viewers.toLocaleString()} viewers
                </Text>
                <View style={styles.watchBtn}>
                  <Text style={styles.watchBtnText}>Watch Stream</Text>
                </View>
              </View>
            </TouchableHighlight>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#0f0f13', paddingTop: 28},
  back: {color: '#888', fontSize: 15, paddingHorizontal: 32, marginBottom: 8},
  header: {fontSize: 24, fontWeight: '700', color: '#fff', paddingHorizontal: 32, marginBottom: 20},
  grid: {paddingHorizontal: 24, paddingBottom: 40},
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  cardInner: {padding: 18, gap: 12},
  streamNo: {fontSize: 16, fontWeight: '700', color: '#f0f0f5'},
  badges: {flexDirection: 'row', gap: 8},
  langBadge: {fontSize: 12, fontWeight: '600', color: '#f0f0f5', backgroundColor: 'rgba(255,255,255,0.07)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20},
  qualityBadge: {fontSize: 12, fontWeight: '600', color: '#f0f0f5', backgroundColor: 'rgba(255,255,255,0.07)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20},
  hdBadge: {backgroundColor: 'rgba(108,99,255,0.2)', color: '#a89fff'},
  viewers: {fontSize: 12, color: '#888'},
  watchBtn: {backgroundColor: '#6c63ff', borderRadius: 10, paddingVertical: 10, alignItems: 'center'},
  watchBtnText: {color: '#fff', fontWeight: '600', fontSize: 14},
});
