import React from 'react';
import {View, Text, TouchableOpacity, Image, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ROUTES from '../navigations/routes/Routes';
import {useAuth} from '../contexts/AuthContex';

// ICONS
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const MenuScreen = () => {
  const navigation = useNavigation<any>();
  const {user, logout} = useAuth();

  return (
    <ScrollView className="flex-1 bg-gray-100">
      {/* TOP HEADER */}
      <View className="bg-yellow-400 rounded-b-3xl px-6 pt-10 pb-8 shadow-md">
        <View className="flex-row items-center">
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
            }}
            className="w-16 h-16 rounded-full border border-white"
          />

          <View className="ml-4">
            <Text className="text-lg font-semibold text-black">User</Text>
            <Text className="text-sm text-gray-900">
              Account Status:{' '}
              <Text className="font-semibold text-red-700">
                Update Your Information
              </Text>
            </Text>

            <TouchableOpacity
              className="mt-2 bg-white px-4 py-1.5 rounded-full self-start"
              onPress={() => navigation.navigate(ROUTES.UPDATEPROFILE)}>
              <Text className="text-black font-medium text-sm">
                VIEW PROFILE
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* MAIN MENU BLOCK */}
      <View className="mt-6 mx-4 bg-white rounded-2xl shadow p-4">
        {/* My Bookings */}
        <TouchableOpacity
          className="flex-row justify-between items-center py-4"
          onPress={() => navigation.navigate(ROUTES.BOOKINGS)}>
          <View className="flex-row items-center">
            <Ionicons name="time-outline" size={22} color="#000" />
            <Text className="text-black text-base ml-3">My Bookings</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </TouchableOpacity>

        {/* Saved Addresses */}
        <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-gray-200">
          <View className="flex-row items-center">
            <Ionicons name="location-outline" size={22} color="#000" />
            <Text className="text-black text-base ml-3">Saved Addresses</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </TouchableOpacity>

        {/* Wallet */}
        <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-gray-200">
          <View className="flex-row items-center">
            <MaterialIcons
              name="account-balance-wallet"
              size={22}
              color="#000"
            />
            <Text className="text-black text-base ml-3">RB Wallet</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </TouchableOpacity>

        {/* Help & Support */}
        <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-gray-200">
          <View className="flex-row items-center">
            <Ionicons name="help-circle-outline" size={22} color="#000" />
            <Text className="text-black text-base ml-3">Help & Support</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </TouchableOpacity>
      </View>

      {/* LEGAL SECTION */}
      <Text className="text-gray-500 text-sm mt-6 mx-5 mb-2">Legal</Text>

      <View className="mx-4 bg-white rounded-2xl shadow p-4">
        {/* Cancellation Policy */}
        <TouchableOpacity className="flex-row justify-between items-center py-4">
          <View className="flex-row items-center">
            <MaterialIcons name="cancel" size={22} color="#000" />
            <Text className="text-black text-base ml-3">
              Cancellation Policy
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </TouchableOpacity>

        {/* Terms & Conditions */}
        <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-gray-200">
          <View className="flex-row items-center">
            <MaterialIcons name="description" size={22} color="#000" />
            <Text className="text-black text-base ml-3">
              Terms & Conditions
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </TouchableOpacity>

        {/* Privacy Policy */}
        <TouchableOpacity className="flex-row justify-between items-center py-4 border-t border-gray-200">
          <View className="flex-row items-center">
            <FontAwesome name="shield" size={20} color="#000" />
            <Text className="text-black text-base ml-3">Privacy Policy</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#555" />
        </TouchableOpacity>

        {/* Logout */}
       
<TouchableOpacity
  onPress={async () => {
    await logout();

    navigation.reset({
      index: 0,
      routes: [{ name: ROUTES.ROOT }],  // FIXED
    });
  }}
  className="flex-row justify-between items-center py-4"
>
  <View className="flex-row items-center">
    <MaterialIcons name="logout" size={22} color="red" />
    <Text className="text-red-600 text-base ml-3">Logout</Text>
  </View>
</TouchableOpacity>
      </View>

      <View className="h-10" />
    </ScrollView>
  );
};

export default MenuScreen;
