import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {Image} from 'react-native';
import ROUTES from '../navigations/routes/Routes';

type BookingData = {
  _id: string;
  createdAt: string;
  status: string;
  vehicleId: {
    name: string;
    image: string;
    calculatedPrice: number;
    calculatedIncludedKm: number;
  };
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  location: string;
  totalPrice: number;
};

type RootParams = {
  BookingConfirmation: {
    booking: BookingData;
  };
};

type BookingRouteProp = RouteProp<RootParams, 'BookingConfirmation'>;

const BookingConfirmationScreen = () => {
  const route = useRoute<BookingRouteProp>();
  const navigation = useNavigation();

  const booking = route.params?.booking;

  if (!booking) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <Text>No Booking Found!</Text>
      </SafeAreaView>
    );
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <ScrollView className="flex-1 px-4 pt-4">
        {/* Title Block */}
        <View className="bg-green-50 p-5 rounded-xl items-center">
          <Text className="text-green-600 text-2xl font-bold">
            Booking Confirmed!
          </Text>
          <Text className="text-gray-700 mt-1 text-sm">
            Your ride is ready to roll!
          </Text>
        </View>

        {/* Booking ID */}
        <View className="bg-white mt-4 p-4 rounded-xl shadow">
          <Text className="text-black font-semibold text-base">
            Booking ID: {booking._id}
          </Text>
          <Text className="text-gray-600 mt-1 text-sm">
            Booked on: {formatDate(booking.createdAt)}
          </Text>
        </View>

        {/* Vehicle Details */}
        <View className="bg-white mt-4 p-4 rounded-xl shadow">
          <Text className="text-black font-semibold text-base mb-2">
            Vehicle Details
          </Text>

          <Image
            source={{uri: booking.vehicleId.image}}
            resizeMode="contain"
            className="w-full h-36 rounded-lg"
          />

          <Text className="text-black mt-2 font-medium text-lg">
            {booking.vehicleId.name}
          </Text>

          <Text className="text-gray-700 mt-1">
            Price: ₹{booking.totalPrice.toFixed(2)}
          </Text>
        </View>

        {/* Booking Details */}
        <View className="bg-white mt-4 p-4 rounded-xl shadow">
          <Text className="text-black font-semibold text-base mb-3">
            Booking Details
          </Text>

          {/* Pickup */}
          <View className="flex-row mb-2">
            <Text className="w-28 text-gray-600">Pickup:</Text>
            <Text className="text-black font-medium">
              {booking.startDate} at {booking.startTime}
            </Text>
          </View>

          {/* Dropoff */}
          <View className="flex-row mb-2">
            <Text className="w-28 text-gray-600">Dropoff:</Text>
            <Text className="text-black font-medium">
              {booking.endDate} at {booking.endTime}
            </Text>
          </View>

          {/* Location */}
          <View className="flex-row mb-2">
            <Text className="w-28 text-gray-600">Location:</Text>
            <Text className="text-black font-medium">{booking.location}</Text>
          </View>

          {/* Status */}
          <View className="flex-row mb-2">
            <Text className="w-28 text-gray-600">Status:</Text>
            <Text className="text-green-600 font-semibold uppercase">
              {booking.status}
            </Text>
          </View>
        </View>

        {/* View Invoice */}
        <TouchableOpacity
          className="bg-yellow-400 p-4 rounded-xl mt-5"
          onPress={() => console.log('Invoice screen later')}>
          <Text className="text-black text-center font-semibold">
            View Invoice
          </Text>
        </TouchableOpacity>

        {/* Back to Home */}
        <TouchableOpacity
          onPress={() =>
            (navigation as any).navigate(ROUTES.MAIN_TABS, {
              screen: ROUTES.HOME, //  direct to Home tab
            })
          }
          className="bg-blue-600 rounded-xl mx-4 mt-4 p-4">
          <Text className="text-white text-center font-semibold">
            Back to Home
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BookingConfirmationScreen;

const styles = StyleSheet.create({});
