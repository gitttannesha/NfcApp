import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  StyleSheet,
  LayoutAnimation,
  UIManager,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ChildProgress() {
  const [candidates, setCandidates] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const stored = await AsyncStorage.getItem('candidates');
        if (stored) {
          const parsed = JSON.parse(stored);
          setCandidates(parsed);
          setFiltered(parsed);
        }
      } catch (err) {
        console.error('Error loading progress:', err);
      }
    };
    fetchProgress();
  }, []);

  const handleSearch = (text) => {
    setSearch(text);
    if (text.trim() === '') {
      setFiltered(candidates);
    } else {
      const filteredData = candidates.filter((c) =>
        c.name.toLowerCase().includes(text.toLowerCase())
      );
      setFiltered(filteredData);
    }
  };

  const toggleExpand = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(expanded === index ? null : index);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📊 Child Progress Tracker</Text>

      {/* 🔍 Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search child by name..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={handleSearch}
      />

      {filtered.length === 0 ? (
        <Text style={styles.empty}>No candidates found 😕</Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item, i) => i.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <Pressable onPress={() => toggleExpand(index)}>
                <Text style={styles.name}>{item.name}</Text>
              </Pressable>

              {expanded === index && (
                <View style={styles.details}>
                  <Text>👩‍🏫 Mentor: {item.mentor}</Text>
                  {item.tests && item.tests.length > 0 ? (
                    item.tests.map((test, i) => (
                      <View key={i} style={styles.testItem}>
                        <Text>🧠 Score: {test.score}</Text>
                        <Text>📅 Date: {test.date}</Text>
                      </View>
                    ))
                  ) : (
                    <Text>No tests given yet</Text>
                  )}
                </View>
              )}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb', padding: 15 },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#222',
  },
  searchBar: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    color: '#000',
  },
  empty: { textAlign: 'center', color: '#777', fontSize: 16, marginTop: 50 },
  card: {
    backgroundColor: '#fff',
    marginVertical: 8,
    borderRadius: 12,
    padding: 15,
    elevation: 3,
  },
  name: { fontSize: 18, fontWeight: '600', color: '#333' },
  details: { marginTop: 10, paddingLeft: 10 },
  testItem: {
    marginTop: 5,
    borderLeftWidth: 2,
    borderLeftColor: '#007BFF',
    paddingLeft: 10,
  },
});
