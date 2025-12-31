// import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
// import React, { useEffect, useRef, useState } from 'react'
// import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

// interface User {
//   firstName?: string;
//   email?: string;
//   phone?: string;
//   id?: string;
// }

// type RootStackParamList = {
//   Otp: { sessionId: string; phone: string; isLogin?: boolean };
//   ProfileCompletion: { phone: string };
//   Home: undefined; // No params for Home
//   // Add other screens if needed
// };

// type OtpScreenRouteProp = RouteProp<RootStackParamList, 'Otp'>;

// const OtpScreen = () => {
//   const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
//   const route = useRoute<OtpScreenRouteProp>();
//   const navigation = useNavigation();
//   const inputRefs = useRef<(TextInput | null) []>(new Array(6).fill(null));
//   const [error,setError] = useState<string | null>(null);

// useEffect(() => {
//     inputRefs.current[0]?.focus();
// },[])

// //   const { sessionId, phone } = route.params;

// const handleChange = (value: string, index: number) => {
//   // allow only digits OR empty string
//   if (/^\d$/.test(value) || value === '') {
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

// if (value && index < 5) {
//   inputRefs.current[index + 1]?.focus();
// } else if (!value && index > 0) {
//   inputRefs.current[index - 1]?.focus();
// }

// const handleKeyPress = (e: any, index: number) => {
//   if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
//     inputRefs.current[index - 1]?.focus();
//   }
// };

//   return (
//     <View className='flex-1 bg-white p-6 items-center justify-center'>
//       <Text className='text-2xl font-bold text-gray-700 mb-2'>Enter OTP</Text>
//       <Text className='text-gray-500 mb-7'>We have sent you an OTP on your Phone number</Text>
//       <View className='flex-row justify-between w-2/3 mb-6 gap-1'>
//         {otp?.map((digit,index) => (
//            <TextInput key={index} ref={(ref) => (inputRefs.current[index] = ref)}

//            className='border border-gray-4000 rounded-xl px-4 py-3 text-lg text-center w-12'
//            maxLength={1}
//            value={digit}
//            onChangeText={(value) => handleChange(value,index)}
//            onKeyPress={(e) => handleKeyPress(e,index)}
//            autoFocus={index === 0}
//            />
//            ))}
//       </View>
//            {error && <Text className='text-red-500'>{error}</Text>}
//            <TouchableOpacity className='bg-green-600 py-4 px-8 rounded-xl items-center w-2/3'>
//             <Text>Verify</Text>
//            </TouchableOpacity>
//     </View>
//   );
// };

// export default OtpScreen

// const styles = StyleSheet.create({})

import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {useAuth} from '../contexts/AuthContex';

type RootStackParamList = {
  Otp: {sessionId: string; phone: string; isLogin?: boolean};
};

type OtpScreenRouteProp = RouteProp<RootStackParamList, 'Otp'>;

const OtpScreen = () => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const route = useRoute<OtpScreenRouteProp>();
  const navigation = useNavigation();
  const inputRefs = useRef<(TextInput | null)[]>(new Array(6).fill(null));
  const [error, setError] = useState<string | null>(null);
  const {verifyOtp} = useAuth();
  const {sessionId, phone} = route?.params;

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('please enter a 6 digit OTP');
      return;
    }

    try {
      const user = await verifyOtp(sessionId, otpString, phone);
      if (user && (!user.firstName?.trim() || !user.email?.trim())) {
      } else {
        navigation.navigate('Home');
      }
    } catch (err) {
      setError('Invalid OTP');
    }
  };

  useEffect(() => {
    // focus first box automatically
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (value: string, index: number) => {
    if (/^\d$/.test(value) || value === '') {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Move forward if value entered
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }

      // Move backward if deleted
      if (!value && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View className="flex-1 bg-white p-6 items-center justify-center">
      <Text className="text-2xl font-bold text-gray-700 mb-2">Enter OTP</Text>
      <Text className="text-gray-500 mb-7">
        We have sent you an OTP on your phone number
      </Text>

      <View className="flex-row justify-between w-2/3 mb-6 gap-2">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref: TextInput | null) => {
              inputRefs.current[index] = ref;
            }}
            className="border border-gray-400 rounded-xl px-4 py-3 text-lg text-center w-12"
            maxLength={1}
            value={digit}
            onChangeText={value => handleChange(value, index)}
            onKeyPress={e => handleKeyPress(e, index)}
            // keyboardType="number-pad"
            autoFocus={index === 0}
          />
        ))}
      </View>

      {error && <Text className="text-red-500">{error}</Text>}

      <TouchableOpacity
        onPress={handleVerify}
        className="bg-green-600 py-4 px-8 rounded-xl items-center w-2/3">
        <Text className="text-white text-lg font-semibold">Verify</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({});
