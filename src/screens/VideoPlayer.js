import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Video from 'react-native-video';
import { useNavigation } from '@react-navigation/native';

const VideoPlayer = ({ route }) => {
  const navigation = useNavigation();
  const { video, topic } = route.params;

  const [showTopic, setShowTopic] = useState(true);
  const [showQuizBtn, setShowQuizBtn] = useState(false);
  const [paused, setPaused] = useState(true);   // ⭐ Start paused

  const videoPath = `asset:/videos/${video}.mp4`;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTopic(false);
      setPaused(false);   // ⭐ Start video after showing topic
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* ⭐ Single Video Component */}
      <Video
        source={{ uri: videoPath }}
        style={styles.video}
        resizeMode="contain"
        paused={paused}      // ⭐ Paused until topic hides
        controls={true}
        onEnd={() => setShowQuizBtn(true)}
      />

      {/* ⭐ Show Topic on top of video */}
      {showTopic && (
        <View style={styles.topicOverlay}>
          <Text style={styles.topicText}>{topic}</Text>
        </View>
      )}

      {/* ⭐ Show Quiz Button after video ends */}
      {showQuizBtn && (
        <TouchableOpacity
          style={styles.floatBtn}
          onPress={() => navigation.navigate("QuizScreen", { topic })}
        >
          <Text style={styles.btnText}>Take Quiz</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default VideoPlayer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  video: {
    width: '100%',
    height: '100%',
  },

  topicOverlay: {
    position: 'absolute',
    top: '40%',
    width: '100%',
    alignItems: 'center',
  },

  topicText: {
    fontSize: 32,
    color: 'white',
    fontWeight: 'bold',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  floatBtn: {
    position: 'absolute',
    bottom: '15%',
    left: '50%',
    transform: [{ translateX: -75 }],
    backgroundColor: '#ffbc00',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    elevation: 10,
  },

  btnText: {
    fontSize: 18,
    color: 'black',
    fontWeight: 'bold',
  },
});
