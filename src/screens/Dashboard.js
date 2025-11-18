import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

import childProgressImg from '../images/progress.png';
import questionsImg from '../images/question.png';
import nfcReaderImg from '../images/NFC.png';
import addCandidateImg from '../images/candidate.png';

export default function Dashboard({ navigation }) {

  const buttons = [
    { name: 'Child Progress', image: childProgressImg, screen: 'ChildProgress' },
    { name: 'Questions', image: questionsImg, screen: 'Questions' },
    { name: 'NFC Reader', image: nfcReaderImg, screen: 'NFC Reader' },
    { name: 'Add Candidate', image: addCandidateImg, screen: 'AddCandidate' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 NFC Quiz Dashboard</Text>

      <View style={styles.grid}>
        {buttons.map((btn, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => navigation.navigate(btn.screen)}
          >
            <Image source={btn.image} style={styles.cardImage} />
            <Text style={styles.cardText}>{btn.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f2027',
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#2c5364',
    margin: 10,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    width: 140,
    height: 140,
    justifyContent: 'center',
    shadowColor: '#000',
    elevation: 5,
  },
  cardImage: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 10,
  },
});
