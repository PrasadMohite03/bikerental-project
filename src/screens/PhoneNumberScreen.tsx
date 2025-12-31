import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContex';

type RootStackParamList = {
  PhoneNumber: undefined;
  Otp: {sessionId: string; phone: string; isLogin?: boolean};
  ProfileCompletion: {phone: string};
  Home: undefined;
};

export type PhoneNumberScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'PhoneNumber'
>;

const PhoneNumberScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const navigation = useNavigation<PhoneNumberScreenNavigationProp>();
  const [error, setError] = useState<string | null>(null);
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const {sendOtp} = useAuth();

  const handleContinue = async () =>{
    if(!phoneNumber){
        setError("Phone no is required ");
        return;
    }
    try{
        const sessionId = await sendOtp(phoneNumber);
        navigation.navigate('Otp', {sessionId, phone: phoneNumber, isLogin})
    }catch(err){
        setError("Failed to send OTP")
    }
  }
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View>
        <Image
          className="w-full h-64 object-cover"
          source={{
            uri: 'https://images.pexels.com/photos/980382/pexels-photo-980382.jpeg',
          }}
        />
      </View>

      <View className="flex-1 justify-center items-center px-6">
        <Text className="text-gray-500 text-xl font-semibold mb-8 text-center ">
          Mobility for Everyone!
        </Text>
        <Text className="text-gray-700 text-lg font-medium mb-6 text-center">
          {isLogin ? 'Login' : 'SignUp'}
        </Text>

        <View className="w-full mb-6">
          <View className="flex-row items-center border border-gray-300 rounded-xl p-3 bg-white">
            <Image
              source={{uri: 'https://flagcdn.com/w20/in.png'}} //Indian flag
              className="w-6 h-4 mr-2"
              resizeMode="contain"
            />
            <Text className="text-gray-500 mr-2">+91 </Text>
            <TextInput
              className="flex-1 text-lg"
              placeholder="Enter your Phone No"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>
        </View>
        {error && <Text className="text-red-500">{error}</Text>}

        <TouchableOpacity onPress={handleContinue} className="w-full bg-yellow-400 py-4 rounded-xl mb-4">
          <Text className="text-black text-center font-semibold text-lg">
            Get OTP
          </Text>
        </TouchableOpacity>
        <View className="flex-row items-center mb-6">
          <TouchableOpacity className="mr-2">
            <View className="w-5 h-5 border border-gray-400 rounded-sm" />
          </TouchableOpacity>
          <Text className="text-gray-600 text-sm">
            Get Updates on Calls/WhatsApp
          </Text>
        </View>

        <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
          <Text className="text-blue-500 text-sm">
            {isLogin
              ? 'Need to SignUp? Click here'
              : 'Already have an account? Login'}
          </Text>
        </TouchableOpacity>
        <Text className="text-blue-500 text-sm text-center mt-4">By clicking through, I agree with Terms & Conditions and Privacy Policy</Text>
      </View>
    </SafeAreaView>
  );
};

export default PhoneNumberScreen;

const styles = StyleSheet.create({});
