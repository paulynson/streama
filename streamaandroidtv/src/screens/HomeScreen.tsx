import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableHighlight,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import {fetchMatches, badgeUrl, posterUrl} from '../api';

type Match = {
  id: string;
  title: string;
  date: number;
  popular: boolean;
  poster?: string;
  teams: {home: {name: string; badge: string}; away: {name: string; badge: string}};
  sources: {source: string; id: string}[];
};

export default function HomeScreen({navigation}: any) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches()
      .then(setMatches)
      .finally(() => setLoading(false));
  }, []);

  const onPress = useCallback(
    (match: Match) => {
      const source = match.sources?.[0]?.source;
      const id = match.sources?.[0]?.id;
      if (!source || !id) return;
      navigation.navigate('Streams', {source, id, title: match.title});
    },
    [navigation],
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6c63ff" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0f0f13" />
      <Text style={styles.header}>⚽ Streama</Text>
      <FlatList
        data={matches}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={styles.grid}
        renderItem={({item}) => (
          <TouchableHighlight
            style={styles.card}
            underlayColor="#1e1e2e"
            onPress={() => onPress(item)}
            hasTVPreferredFocus={matches.indexOf(item) === 0}>
            <View>
              {item.poster ? (
                <Image
                  source={{uri: posterUrl(item.poster)}}
                  style={styles.poster}
                />
              ) : (
                <View style={styles.posterPlaceholder} />
              )}
              <View style={styles.cardBody}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>
                <View style={styles.teams}>
                  <View style={styles.team}>
                    <Image
                      source={{uri: badgeUrl(item.teams.home.badge)}}
                      style={styles.badge}
                    />
                    <Text style={styles.teamName} numberOfLines={1}>
                      {item.teams.home.name}
                    </Text>
                  </View>
                  <Text style={styles.vs}>VS</Text>
                  <View style={styles.team}>
                    <Image
                      source={{uri: badgeUrl(item.teams.away.badge)}}
                      style={styles.badge}
                    />
                    <Text style={styles.teamName} numberOfLines={1}>
                      {item.teams.away.name}
                    </Text>
                  </View>
                </View>
                <Text style={styles.date}>
                  🕐 {new Date(item.date).toLocaleString()}
                </Text>
                {item.popular && (
                  <Text style={styles.popular}>🔥 Popular</Text>
                )}
              </View>
            </View>
          </TouchableHighlight>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#0f0f13'},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f0f13'},
  header: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    paddingHorizontal: 32,
    paddingTop: 28,
    paddingBottom: 16,
  },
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
  poster: {width: '100%', height: 140, resizeMode: 'cover'},
  posterPlaceholder: {width: '100%', height: 140, backgroundColor: '#1a1a24'},
  cardBody: {padding: 14, gap: 10},
  title: {fontSize: 13, fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: 0.5},
  teams: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  team: {flex: 1, alignItems: 'center', gap: 6},
  badge: {width: 44, height: 44, resizeMode: 'contain'},
  teamName: {fontSize: 11, fontWeight: '600', color: '#f0f0f5', textAlign: 'center'},
  vs: {fontSize: 11, fontWeight: '700', color: '#888', backgroundColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20},
  date: {fontSize: 11, color: '#888'},
  popular: {fontSize: 11, fontWeight: '600', color: '#f97316', backgroundColor: 'rgba(249,115,22,0.15)', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20, alignSelf: 'flex-start'},
});
