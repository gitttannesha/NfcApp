import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from '../screens/Dashboard';
import ChildProgress from '../screens/Childprogress';
import Question from '../screens/Question';
import NfcReader from '../screens/NfcReader';
import AddCandidate from '../screens/Addcandidate';
import VideoPlayer from '../screens/VideoPlayer';
import QuizScreen from '../screens/QuizScreen';





const Stack = createNativeStackNavigator();

export default function AppNavigator() {
   
  return (

    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="AddCandidate" component={AddCandidate} />
      <Stack.Screen name="ChildProgress" component={ChildProgress} />
      <Stack.Screen name="Questions" component={Question} />
      <Stack.Screen name="NFC Reader" component={NfcReader} />
      <Stack.Screen name="VideoPlayer" component={VideoPlayer} />
      <Stack.Screen name="QuizScreen" component={QuizScreen} />


    </Stack.Navigator>
  
   
  );
}