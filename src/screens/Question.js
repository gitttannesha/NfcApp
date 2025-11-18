import React, { useState, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Image, Animated } from 'react-native';
import QuizData from '../data/QuizData';
import { ImageMap } from '../utilis/ImageMap';

export default function Question({navigation}) {
  const [level, setLevel] = useState(null); // Level 1, Level 2, Level 3
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Filter questions based on selected level
  const questions = level
    ? QuizData.filter((q) => q.topic === level)
    : [];

  const current = questions[index];

  const animateMsg = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const handleAnswer = (selectedOption) => {
    const chosen = current.options[selectedOption];
    setSelectedImage(chosen.image);

    if (selectedOption === current.answer) {
      setMessage('🎉 Correct!');
      animateMsg();
      setTimeout(nextQuestion, 1200);
    } else {
      if (attempt === 0) {
        setAttempt(1);
        setMessage('❗ Try Again');
        animateMsg();
      } else {
        setMessage('❌ Wrong Again — Moving Ahead');
        animateMsg();
        setTimeout(nextQuestion, 1200);
      }
    }
  };

  const nextQuestion = () => {
    setAttempt(0);
    setMessage('');
    setSelectedImage(null);

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setLevel(null); // go back to level selection
      setIndex(0);
    }
  };

  if (!level) {
    // Level selection view
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🎯 Choose Your Level</Text>
        {['Level 1', 'Level 2', 'Level 3'].map((lvl) => (
          <Pressable
            key={lvl}
            style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.96 }] }]}
            onPress={() => setLevel(lvl)}
          >
            <Text style={styles.cardText}>{lvl}</Text>
          </Pressable>

))}
      </View>
    );
  }

  // Quiz view
  return (
    <View style={styles.container}>
      <Text style={styles.topic}>{level}</Text>
      <Text style={styles.qNo}>Question {index + 1} / {questions.length}</Text>

      <View style={styles.card}>
        <Text style={styles.question}>{current.question}</Text>

        {selectedImage && ImageMap[selectedImage] && (
          <Image
            source={ImageMap[selectedImage]}
            style={styles.image}
            resizeMode="contain"
          />
        )}

        <View style={styles.optionBox}>
          {Object.entries(current.options).map(([key, val]) => (
            <Pressable
              key={key}
              style={styles.optionButton}
              onPress={() => handleAnswer(key)}
            >
              <Text style={styles.optionText}>{key}. {val.text}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {message !== '' && (
        <Animated.Text style={[styles.message, { opacity: fadeAnim }]}>
          {message}
        </Animated.Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fc',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 30,
    color: '#333',
  },
  card: {
    marginTop: 20,
    width: '90%',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 22,
    elevation: 5,
    alignItems: 'center',
  },
  cardText: {
    color: '#4345d6ff',
    fontSize: 22,
    fontWeight: '600',
  },
  topic: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#004AAD',
  },
  qNo: {
    marginTop: 4,
    fontSize: 16,
    color: 'gray',
  },
  question: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  optionBox: {
    marginTop: 15,
    width: '100%',
  },
  optionButton: {
    backgroundColor: '#4A90E2',
    marginVertical: 6,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '500',
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 15,
    borderRadius: 15,
  },
  message: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FF7A00',
  },
});
