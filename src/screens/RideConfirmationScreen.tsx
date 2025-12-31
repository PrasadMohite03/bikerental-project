// import {
//   SafeAreaView,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import React from 'react';
// import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
// import {useAuth} from '../contexts/AuthContex';
// import {Image} from 'react-native';
// import axios from 'axios';
// import ROUTES from '../navigations/routes/Routes';
// import booking from '../../BikeRentalBackend/models/Booking';

// const RideConfirmationScreen = () => {
//     const navigation = useNavigation();
//     const {token} = useAuth();

//     type RootStackParamList = {
//         RideConfirmation: {
//             selectedVehicle: {
//                 _id: string;
//                 name: string;
//                 calculatedPrice: number;
//                 calculatedIncludedKm: number;
//             };
//             pickupDate: string;
//             pickupTime: string;
//             dropoffDate: string;
//             dropoffTime: string;
//             location?: string;
//         };
//     };
//     type RideConfirmationRouteProp = RouteProp<
//     RootStackParamList,
//     'RideConfirmation'
//     >;
//     const route=useRoute<RideConfirmationRouteProp>();
//     const {
//         selectedVehicle,
//         pickupDate = '',
//         pickupTime ='',
//         dropoffDate ='',
//         dropoffTime ='',
//         location = '',
//     } = route.params ?? {};

//   const handleProceedToPay = async () => {
//   try {
//    const response = await axios.post(
//       'http://10.0.2.2:3000/api/bookings/create',
//       {
//         vehicleId: selectedVehicle?._id,
//         startDate: pickupDate,
//         startTime: pickupTime,
//         endDate: dropoffDate,
//         endTime: dropoffTime,
//         location,
//         totalPrice: selectedVehicle.calculatedPrice * 1.28,
//       },{
//         headers:{Authorization: `Bearer ${token}`}
//       }
//     );

//     navigation.navigate(ROUTES.BOOKCONFIMRAITON,{booking:response.data.booking})

//     console.log("Booking Created:", response.data);
//   } catch (err) {
//     console.error("Error creating booking", err);
//   }
// };


//   return (
//     <SafeAreaView className="flex-1 bg-gray-100">
//       <ScrollView className="flex-1">
//         <View className="bg-yellow-400 rounded-b-3xl px-5 pt-4 pb-6">
//           <Text className="text-black text-lg font-semibold text-center">
//             SUMMARY
//           </Text>

//           <Image
//             resizeMode="contain"
//             className="w-[250px] h-[130px] self-center mt-3"
//             source={{uri: selectedVehicle?.image}}
//           />
//         </View>
//         <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
//           <Text className="text-gray-700 text-base font-semibold mb-3">
//             Booking Details
//           </Text>
//           <View className="bg-gray-100 p-3 rounded-lg mb-3">
//             <View className="flex-row justify-between items-center mb-2">
//               <View className="flex-row items-center">
//                 <Text className="text-gray-500 text-base mr-2">Pickup:</Text>
//                 <Text className="text-black font-medium">{pickupDate}</Text>
//                 <Text className="text-gray-500 text-base ml-1">at</Text>
//                 <Text className="text-black font-medium ml-1">
//                   {pickupTime}
//                 </Text>
//               </View>
//               <Text className="text-gray-400 text-sm">📍</Text>
//             </View>
//           </View>

//           <View className="bg-gray-100 p-3 rounded-lg mb-3">
//             <View className="flex-row justify-between items-center mb-2">
//               <View className="flex-row items-center">
//                 <Text className="text-gray-500 text-base mr-2">Dropoff:</Text>
//                 <Text className="text-black font-medium">{dropoffDate}</Text>
//                 <Text className="text-gray-500 text-base ml-1">at</Text>
//                 <Text className="text-black font-medium ml-1">
//                   {dropoffTime}
//                 </Text>
//               </View>
//               <Text className="text-gray-400 text-sm">📍</Text>
//             </View>
//           </View>

//           <View className="bg-gray-50 rounded-lg p-3 mb-3">
//             <View className="flex-row justify-between items-center">
//               <Text className="text-gray-500 text-sm">Location</Text>
//               <Text className="text-black font-medium">{location}</Text>
//             </View>
//           </View>

//           <View className="bg-gray-50 rounded-lg p-3 mb-3">
//             <View className="flex-row justify-between items-center">
//               <Text className="text-gray-500 text-sm">Km Included</Text>
//               <Text className="text-black font-medium">
//                 {selectedVehicle?.calculatedIncludedKm}Km
//               </Text>
//             </View>
//           </View>
//           <View className="bg-red-50 rounded-lg p-3">
//             <Text className="text-gray-700 text-sm font-medium">Excludes:</Text>
//             <Text className="text-red-600 text-sm mt-1">
//               Exceeding KM limit is chargeable at Rs 4/Km
//             </Text>
//             <Text className="text-red-600 text-sm">
//               Fuel is not included as part of the booking
//             </Text>
//           </View>
//         </View>

//         {/* Offers / Coupons */}
//         <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
//           <Text className="text-black text-lg font-semibold">
//             Offers/Coupons
//           </Text>

//           <TouchableOpacity className="flex-row justify-between items-center mt-2 border border-gray-200 rounded-xl p-3">
//             {/* Left Text */}
//             <View className="flex-row items-center">
//               <Text className="text-gray-500 text-sm">Apply Coupon</Text>
//             </View>

//             {/* Right Arrow */}
//             <Text className="text-black text-lg">›</Text>
//           </TouchableOpacity>
//         </View>
//         {/* Addons */}
//         <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
//           <Text className="text-black text-lg font-semibold">Addons</Text>

//           <TouchableOpacity className="flex-row justify-between items-center mt-2 border border-gray-200 rounded-xl p-3">
//             {/* Left text */}
//             <Text className="text-blue-500 font-medium">
//               Customize your ride
//             </Text>
//             {/* Right Arrow */}
//             <Text className="text-black text-lg">+</Text>
//           </TouchableOpacity>
//         </View>

//         <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
//           <View className="flex-row justify-between">
//             <Text className="text-black">Vehicle Rental Charges</Text>
//             <Text className="text-black">
//               Rs {selectedVehicle?.calculatedPrice}
//             </Text>
//           </View>
//         </View>

//         {/* Total Payable Amount */}
//         <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
//           <View className="flex-row justify-between">
//             <Text className="text-black font-semibold">
//               Total Payable Amount
//             </Text>

//             <Text className="text-black font-semibold">
//               ₹{(selectedVehicle?.calculatedPrice * 1.28).toFixed(2) || "3608"}
//             </Text>
//           </View>
//         </View>

//         {/* Proceed to Pay Button */}
//         <TouchableOpacity  onPress={handleProceedtoPay} className="bg-yellow-400 rounded-xl mx-4 mt-4 p-4">
//           <Text className="text-black text-center font-semibold ">
//             PROCEED TO PAY
//           </Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default RideConfirmationScreen;

// const styles = StyleSheet.create({});


import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image
} from 'react-native';
import React from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContex';
import axios from 'axios';
import ROUTES from '../navigations/routes/Routes';

// ❌ REMOVE mongoose import
// import booking from '../../BikeRentalBackend/models/Booking';

const RideConfirmationScreen = () => {
  const navigation = useNavigation();
  const { token } = useAuth();

  type RootStackParamList = {
    RideConfirmation: {
      selectedVehicle: {
        _id: string;
        name: string;
        calculatedPrice: number;
        calculatedIncludedKm: number;
        image?: string;
      };
      pickupDate: string;
      pickupTime: string;
      dropoffDate: string;
      dropoffTime: string;
      location?: string;
    };
  };

  type RideConfirmationRouteProp = RouteProp<
    RootStackParamList,
    'RideConfirmation'
  >;

  const route = useRoute<RideConfirmationRouteProp>();

  const {
    selectedVehicle,
    pickupDate = '',
    pickupTime = '',
    dropoffDate = '',
    dropoffTime = '',
    location = '',
  } = route.params ?? {};

  const handleProceedToPay = async () => {
    try {
      const response = await axios.post(
        'http://10.0.2.2:3000/api/bookings/create',
        {
          vehicleId: selectedVehicle?._id,
          startDate: pickupDate,
          startTime: pickupTime,
          endDate: dropoffDate,
          endTime: dropoffTime,
          location,
          totalPrice: selectedVehicle.calculatedPrice * 1.28,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      navigation.navigate(ROUTES.BOOKCONFIMRAITON, {
        booking: response.data.booking,
      });
    } catch (err) {
      console.error('Error creating booking', err);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <ScrollView className="flex-1">
        {/* Header Yellow Box */}
        <View className="bg-yellow-400 rounded-b-3xl px-5 pt-4 pb-6">
          <Text className="text-black text-lg font-semibold text-center">
            SUMMARY
          </Text>

          <Image
            resizeMode="contain"
            className="w-[250px] h-[130px] self-center mt-3"
            source={{ uri: selectedVehicle?.image }}
          />
        </View>

        {/* Booking Details Card */}
        <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
          <Text className="text-gray-700 text-base font-semibold mb-3">
            Booking Details
          </Text>

          {/* Pickup */}
          <View className="bg-gray-100 p-3 rounded-lg mb-3">
            <View className="flex-row justify-between items-center mb-2">
              <View className="flex-row items-center">
                <Text className="text-gray-500 text-base mr-2">Pickup:</Text>
                <Text className="text-black font-medium">{pickupDate}</Text>
                <Text className="text-gray-500 text-base ml-1">at</Text>
                <Text className="text-black font-medium ml-1">
                  {pickupTime}
                </Text>
              </View>
              <Text className="text-gray-400 text-sm">📍</Text>
            </View>
          </View>

          {/* Dropoff */}
          <View className="bg-gray-100 p-3 rounded-lg mb-3">
            <View className="flex-row justify-between items-center mb-2">
              <View className="flex-row items-center">
                <Text className="text-gray-500 text-base mr-2">Dropoff:</Text>
                <Text className="text-black font-medium">{dropoffDate}</Text>
                <Text className="text-gray-500 text-base ml-1">at</Text>
                <Text className="text-black font-medium ml-1">
                  {dropoffTime}
                </Text>
              </View>
              <Text className="text-gray-400 text-sm">📍</Text>
            </View>
          </View>

          {/* Location */}
          <View className="bg-gray-50 rounded-lg p-3 mb-3">
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-500 text-sm">Location</Text>
              <Text className="text-black font-medium">{location}</Text>
            </View>
          </View>

          {/* KM Included */}
          <View className="bg-gray-50 rounded-lg p-3 mb-3">
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-500 text-sm">Km Included</Text>
              <Text className="text-black font-medium">
                {selectedVehicle?.calculatedIncludedKm} Km
              </Text>
            </View>
          </View>

          {/* Excludes */}
          <View className="bg-red-50 rounded-lg p-3">
            <Text className="text-gray-700 text-sm font-medium">Excludes:</Text>
            <Text className="text-red-600 text-sm mt-1">
              Exceeding KM limit is chargeable at Rs 4/Km
            </Text>
            <Text className="text-red-600 text-sm">
              Fuel is not included as part of the booking
            </Text>
          </View>
        </View>

        {/* Offers */}
        <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
          <Text className="text-black text-lg font-semibold">Offers/Coupons</Text>

          <TouchableOpacity className="flex-row justify-between items-center mt-2 border border-gray-200 rounded-xl p-3">
            <Text className="text-gray-500 text-sm">Apply Coupon</Text>
            <Text className="text-black text-lg">›</Text>
          </TouchableOpacity>
        </View>

        {/* Addons */}
        <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
          <Text className="text-black text-lg font-semibold">Addons</Text>

          <TouchableOpacity className="flex-row justify-between items-center mt-2 border border-gray-200 rounded-xl p-3">
            <Text className="text-blue-500 font-medium">Customize your ride</Text>
            <Text className="text-black text-lg">+</Text>
          </TouchableOpacity>
        </View>

        {/* Rental Charge */}
        <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
          <View className="flex-row justify-between">
            <Text className="text-black">Vehicle Rental Charges</Text>
            <Text className="text-black">Rs {selectedVehicle?.calculatedPrice}</Text>
          </View>
        </View>

        {/* Total Price */}
        <View className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
          <View className="flex-row justify-between">
            <Text className="text-black font-semibold">Total Payable Amount</Text>
            <Text className="text-black font-semibold">
              ₹{(selectedVehicle?.calculatedPrice * 1.28).toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Button */}
        <TouchableOpacity
          onPress={handleProceedToPay}
          className="bg-yellow-400 rounded-xl mx-4 mt-4 p-4">
          <Text className="text-black text-center font-semibold">
            PROCEED TO PAY
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default RideConfirmationScreen;

const styles = StyleSheet.create({});
