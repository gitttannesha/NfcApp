import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Animated } from "react-native";
import QuizData from "../data/QuizData";
import { ImageMap } from "../utilis/ImageMap";
import { SafeAreaView } from "react-native";

const QuizScreen = ({ route, navigation }) => {
  const { topic } = route.params;
  const questions = QuizData.filter((q) => q.topic === topic);

  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [disableOptions, setDisableOptions] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const current = questions[index];

  const animateMsg = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const handleOptionPress = (selectedOption) => {
    if (disableOptions) return;

    const chosen = current.options[selectedOption];
    setSelectedImage(chosen.image);
    setDisableOptions(true);

    if (selectedOption === current.answer) {
      setMessage("🎉 Correct!");
      animateMsg();
      setTimeout(nextQuestion, 1200);
    } else {
      if (attempt === 0) {
        setAttempt(1);
        setMessage("❗ Try Again");
        animateMsg();
        setDisableOptions(false); // Allow second attempt
      } else {
        setMessage("❌ Wrong Again — Moving Ahead");
        animateMsg();
        setTimeout(nextQuestion, 1200);
      }
    }
  };

  const nextQuestion = () => {
    setAttempt(0);
    setMessage("");
    setSelectedImage(null);
    setDisableOptions(false);

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      navigation.navigate("QuizCompleted");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.topic}>{topic}</Text>
      <Text style={styles.qNo}>
        Question {index + 1} / {questions.length}
      </Text>

      <View style={styles.card}>
        <Text style={styles.question}>{current.question}</Text>

        {selectedImage && ImageMap[selectedImage] && (
          <Image source={ImageMap[selectedImage]} style={styles.image} resizeMode="contain" />
        )}

        <View style={styles.optionBox}>
          {Object.entries(current.options).map(([key, val]) => (
            <TouchableOpacity
              key={key}
              style={styles.optionButton}
              onPress={() => handleOptionPress(key)}
              disabled={disableOptions}
            >
              <Text style={styles.optionText}>
                {key}. {val.text}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {message !== "" && (
         <SafeAreaView style={styles.messageContainer}>
        <Animated.Text style={[styles.message, { opacity: fadeAnim }]}>
          {message}
        </Animated.Text>
      </SafeAreaView>
    )}
  
    </View>
  );
};

export default QuizScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#F5F9FF",
    paddingTop: 40,
  },

  topic: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#004AAD",
  },

  qNo: {
    marginTop: 4,
    fontSize: 16,
    color: "gray",
  },

  card: {
    marginTop: 25,
    width: "90%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 22,
    elevation: 5,
    alignItems: "center",
  },

  question: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },

  optionBox: {
    marginTop: 15,
    width: "100%",
  },

  optionButton: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#E8F0FE",
  },

  optionText: {
    fontSize: 20,
    color: "#333",
    fontWeight: "500",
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
    fontWeight: "bold",
    color: "#FF7A00",
  },

  messageContainer: {
  position: "absolute",
  bottom: 50,
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
}

});
