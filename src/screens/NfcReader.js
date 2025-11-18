import React, { useEffect, useState } from 'react';
import { View, Text, Animated, Image } from 'react-native';
import NfcManager, { NfcTech } from 'react-native-nfc-manager';
import { ensureVideosUnzipped } from './Videomanager';


// Quiz communication handler
let quizCallback = null;
let quizMode = false;

export const registerQuizHandler = (cb) => {
  quizCallback = cb;
  quizMode = true;
};

export const unregisterQuizHandler = () => {
  quizCallback = null;
  quizMode = false;
};



NfcManager.start();

// Topic Tags Only
const topics = {
  '1D107DB2101080': { title: 'Good-Bad-Habits', video: 'goodbadhabits' },
  '1D147DB2101080': { title: 'Seasons', video: 'seasons' },
  '1D157DB2101080': { title: 'Social-Interaction', video: 'socialinteraction' },
  '1D127DB2101080': { title: 'Traffic-Rules', video: 'trafficrules' },
  '1D117DB2101080': { title: 'Healthy-Foods', video: 'healthyfoods' },
};
// const optionTags = {
//   "1D137DB2101080": "A",
//   "1D167DB2101080": "B",
//   "1D177DB2101080": "C",
//   "1D817CB2101080": "D",
// };


const NfcReader = ({ navigation }) => {
  const [topic, setTopic] = useState('');
  const [scaleAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    const prepareVideos = async () => {
      const path = await ensureVideosUnzipped();
      console.log("Videos extracted to:", path);
    };
    prepareVideos();

    let scanning = true;

    const startNfc = async () => {
      while (scanning) {
        try {
          await NfcManager.requestTechnology(NfcTech.NfcA);
          const tag = await NfcManager.getTag();

          if (tag?.id) {
            console.log("TAG:", tag.id);

            // ✔ Only check topic tags here
            if (topics[tag.id]) {
              const data = topics[tag.id];

              setTopic(data.title);
              animateUnlock();

              navigation.navigate("VideoPlayer", {
                video: data.video,
                topic: data.title
              });

              console.log("PLAYING VIDEO:", data.video);
            }
          }

        } catch (err) {
          console.warn(err);
        } finally {
          await NfcManager.cancelTechnologyRequest();
        }
      }
    };

    startNfc();

    return () => {
      scanning = false;
      NfcManager.cancelTechnologyRequest();
    };
  }, []);

  const animateUnlock = () => {
    scaleAnim.setValue(0);
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 2,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F9FF', justifyContent: 'center', alignItems: 'center' }}>
      <Image
        source={require('../images/NFC.png')}
        style={{ width: 150, height: 150, marginBottom: 30 }}
      />

      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#333' }}>
        Scan an NFC Tag 🎯
      </Text>

      <Text style={{ fontSize: 16, color: '#555', marginTop: 10 }}>
        Bring your tag close to the phone
      </Text>

      {topic ? (
        <Animated.View
          style={{
            marginTop: 40,
            backgroundColor: '#A3D8F4',
            paddingVertical: 20,
            paddingHorizontal: 30,
            borderRadius: 20,
            transform: [{ scale: scaleAnim }],
            shadowColor: '#000',
            shadowOpacity: 0.2,
            shadowRadius: 5,
            elevation: 8,
          }}
        >
          <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#1B4965', textAlign: 'center' }}>
            🌟 {topic} Unlocked! 🌟
          </Text>
          <Text style={{ marginTop: 10, fontSize: 16, color: '#333', textAlign: 'center' }}>
            Get ready for your next learning adventure!
          </Text>
        </Animated.View>
      ) : null}
    </View>
  );
};

export default NfcReader;
