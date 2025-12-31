// import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native'
// import React, { useState } from 'react'
// import RBXLogo from '../assets/images/RBX.png';

// const SubscriptionScreen = () => {
//   const [duration, setDuration] = useState(3);
//   return (
//     <SafeAreaView className='flex-1 bg-white'>
//       <View className='p-4'>
//         <View className='flex-row items-center justify-between'>
//           <Image
//   source={RBXLogo}
//   style={{ width: 100, height: 40 }}
//   resizeMode="contain"
// />

//           <Text className="text-xs font-semibold">Monthly Rental Subscription</Text>
//         </View>
//       </View>
//     </SafeAreaView>
//   )
// }

// export default SubscriptionScreen

// const styles = StyleSheet.create({})

import {Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import { Calendar, Clock } from "lucide-react-native";
import Slider from '@react-native-community/slider';



const SubscriptionScreen = () => {
  const [duration, setDuration] = useState(3);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* TOP BAR */}
      <View className="p-4">
        <View className="flex-row items-center justify-between">
          <Image
            source={{
              uri: 'https://dummyimage.com/100x40/000/fff&text=RBX',
            }}
            className="w-24 h-10"
            resizeMode="contain"
          />
          <Text className="text-xs font-semibold">
            Monthly Rental Subscription
          </Text>
        </View>
      </View>

      {/* HERO BANNER */}
      <View className="items-center">
        <View className="w-full h-48 relative">
          <Image
            source={{
              uri: 'https://dummyimage.com/400x200/ffc107/000&text=Bike+Delivery',
            }}
            className="w-full h-full"
            resizeMode="cover"
          />

          {/* RIGHT BADGE */}
          <Text className="absolute bottom-2 right-4 bg-yellow-400 px-2 py-1 rounded-md text-black font-bold">
            DOORSTEP DELIVERY
          </Text>
        </View>
      </View>

      <View className='p-4 flex-1'>
        <Text className='text-lg font-bold text-center mb-4'>Start your Subscription now!</Text>

        <View className='flex-row gap-2 mb-6'>
          <TouchableOpacity className='flex-1 flex-row items-center border border-gray-300 rounded-lg px-3 py-3 '>
            <Calendar size={18} color="gray"/>
            <Text className='ml-2 font-bold text-center'>Select Date</Text>
          </TouchableOpacity>

          <TouchableOpacity className='flex-1 flex-row items-center border border-gray-300 rounded-lg px-3 py-3 '>
            <Clock size={18} color="gray"/>
            <Text className='ml-2 font-bold text-center'>Select Time</Text>
          </TouchableOpacity>
        </View>

        <Text className='text-base font-semibold mb-3'>Duration</Text>
        <View className='border border-gray-300 rounded-lg p-4 mb-6'>
          <Text>
            {duration} {duration == 1 ? "month" : "months "}
          </Text>

          <Slider
          style={{width:"100%",height:40}}
            minimumValue={1}
            maximumValue={12}
            step={1}
            value={duration}
            minimumTrackTintColor={"faac15"}
            thumbTintColor='#d1d5db'
            onValueChange={(value) => setDuration(value)}
          />
        </View>
        <TouchableOpacity className='bg-yellow-400 py-3 rounded-lg items-center'>
          <Text className='font-bold text-black text-lg'>Search</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

export default SubscriptionScreen;

const styles = StyleSheet.create({});
