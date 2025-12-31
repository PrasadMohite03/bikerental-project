import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Modal,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {Image} from 'react-native';
import PromoImage from '../assets/images/Promo.png';
import dayjs from 'dayjs';
import {Calendar} from 'react-native-calendars';
import ROUTES from '../navigations/routes/Routes';

const HomeScreen = () => {
  const [pickupDate, setPickupDate] = useState<string | null>(null);
  const [pickupTime, setPickupTime] = useState<string | null>(null);
  const [dropoffDate, setDropoffDate] = useState<string | null>(null);
  const [dropoffTime, setDropoffTime] = useState<string | null>(null);

  const [showPickupDate, setShowPickupDate] = useState(false);
  const [showPickupTime, setShowPickupTime] = useState(false);
  const [showDropoffDate, setShowDropoffDate] = useState(false);
  const [showDropoffTime, setShowDropoffTime] = useState(false);

  const navigation = useNavigation();

  const generateTimeSlots = (selectedDate: string | null) => {
    const times: string[] = [];
    const now = dayjs();
    let start;

    if (!selectedDate || dayjs(selectedDate).isAfter(now, 'day')) {
      start = dayjs().startOf('day').hour(0).minute(0).second(0);
    } else {
      start =
        dayjs().minute() > 30
          ? dayjs().add(1, 'hour').minute(0).second(0)
          : dayjs().minute(30).second(0);
    }

    const end = dayjs().endOf('day').hour(23).minute(59);

    while (start.isBefore(end)) {
      times.push(start.format('HH:mm A'));
      start = start.add(30, 'minute');
    }
    return times;
  };

  const pickupTimes = generateTimeSlots(pickupTime);
const dropoffTimes = generateTimeSlots(dropoffTime);

const handleSearch = () => {
  console.log("Search button pressed");

  if (pickupDate && pickupTime && dropoffDate && dropoffTime) {
    navigation.navigate(ROUTES.SEARCH, {
      pickupDate,
      pickupTime,
      dropoffDate,
      dropoffTime,
    });
  } else {
    console.log("Please select all dates and times");
  }
};

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
        <TouchableOpacity className="flex-row items-center">
          <Text className="text-xl font-semibold mr-1">Pune & Mumbai</Text>
          <Ionicons name="chevron-down" size={20} />
        </TouchableOpacity>
        <TouchableOpacity className="flex-row items-center gap-1">
          <Ionicons name="pricetag-outline" size={20} />
          <Text className="text-xl font-semibold mr-1">Offers</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View className="px-4 mt-4">
          <Text className="text-2xl font-bold mb-3">
            Book Now, Ride Anywhere
          </Text>
          <View className="bg-white rounded-xl shadow-sm border border-yellow-400 p-3">
            <Text className="font-semibold mb-2">Pickup</Text>
            <View className="flex-row mb-4 gap-2">
              <TouchableOpacity
                onPress={() => {
                  setShowPickupDate(true);
                  setShowPickupTime(false);
                }}
                className="flex-1 flex-row items-center border border-gray-200 rounded-lg px-3 py-2 bg-white">
                <Ionicons name="calendar-outline" size={18} color="gray" />
                <Text className="ml-2 text-sm text-gray-700">
                  {pickupDate || 'Date'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowPickupTime(true);
                  setShowPickupDate(false);
                }}
                className="flex-1 flex-row items-center border border-gray-200 rounded-lg px-3 py-2 bg-white">
                <Ionicons name="time-outline" size={18} color="gray" />
                <Text className="ml-2 text-sm text-gray-700">
                  {pickupTime || 'Time'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text className="font-semibold mb-2">Drop-off</Text>
            <View className="flex-row mb-4 gap-2">
              <TouchableOpacity
                onPress={() => {
                  setShowDropoffDate(true);
                  setShowDropoffTime(false);
                }}
                className="flex-1 flex-row items-center border border-gray-200 rounded-lg px-3 py-2 bg-white">
                <Ionicons name="calendar-outline" size={18} color="gray" />
                <Text className="ml-2 text-sm text-gray-700">
                  {dropoffDate || 'Date'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowDropoffTime(true);
                  setShowDropoffDate(false);
                }}
                className="flex-1 flex-row items-center border border-gray-200 rounded-lg px-3 py-2 bg-white">
                <Ionicons name="time-outline" size={18} color="gray" />
                <Text className="ml-2 text-sm text-gray-700">
                  {dropoffTime || 'Time'}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={handleSearch}className="bg-yellow-400 rounded-lg py-3">
              <Text className="text-center text-black font-bold text-base">
                Search
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="mt-6">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingHorizontal: 16}}>
            <View className="w-48 mr-4 rounded-xl">
              <Image
                source={{
                  uri: 'https://www.pngitem.com/pimgs/m/333-3338706_honda-activa-4g-logo-hd-png-download.png',
                }}
                className="w-48 h-32 rounded-xl"
                resizeMode="cover"
              />
              <Text className="text-center font-semibold mt-2 mb-3">
                RBX Subscription
              </Text>
            </View>

            <View className="w-48 mr-4 rounded-xl">
              <Image
                source={{
                  uri: 'https://www.pngitem.com/pimgs/m/174-1748710_honda-shine-sp-bs4-hd-png-download.png',
                }}
                className="w-48 h-32 rounded-xl"
                resizeMode="cover"
              />
              <Text className="text-center font-semibold mt-2 mb-3">
                Low Prices
              </Text>
            </View>

            <View className="w-48 mr-4 rounded-xl">
              <Image
                source={{
                  uri: 'https://www.pngitem.com/pimgs/m/247-2478216_royal-enfield-himalayan-hd-png-download.png',
                }}
                className="w-48 h-32 rounded-xl"
                resizeMode="cover"
              />
              <Text className="text-center font-semibold mt-2 mb-3">
                Adventures by RB
              </Text>
            </View>
          </ScrollView>
        </View>
        <View className="px-4 mt-6 mb-6">
          <View className="bg-white rounded-xl shadow-md overflow-hidden">
            <Image
              source={PromoImage}
              style={{width: 300, height: 150, borderRadius: 12}}
              resizeMode="cover"
            />
          </View>
        </View>

        <View className="mt-6">
          <View className="flex-row items-center justify-between px-4 mb-3">
            <Text className="text-lg font-bold">User's Top Picks</Text>
            <TouchableOpacity>
              <Text className="text-sm font-semibold text-blue-600">
                View All
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingHorizontal: 16}}>
          <View>
            <Image
              source={{
                uri: 'https://www.pngitem.com/pimgs/m/194-1940274_honda-closes-gap-with-bajaj-auto-for-no.png',
              }}
              className="w-48 h-32 rounded-xl"
              resizeMode="cover"
            />
            <Text className="text-center font-semibold mt-2 mb-3">
              Honda Activa 6G
            </Text>
          </View>

          <View>
            <Image
              source={{
                uri: 'https://www.pngitem.com/pimgs/m/558-5585903_2020-royal-enfield-himalayan-411-efi-abs-in.png',
              }}
              className="w-48 h-32 rounded-xl"
              resizeMode="cover"
            />
            <Text className="text-center font-semibold mt-2 mb-3">
              Royal Enfield Himalayan
            </Text>
          </View>

          <View>
            <Image
              source={{
                uri: 'https://www.pngitem.com/pimgs/m/193-1938850_tvs-ntorq-125-price-hd-png-download.png',
              }}
              className="w-48 h-32 rounded-xl"
              resizeMode="cover"
            />
            <Text className="text-center font-semibold mt-2 mb-3">
              TVS Ntorq 125
            </Text>
          </View>
        </ScrollView>
      </ScrollView>

      {/* Pickup Date Modal */}
      <Modal
        visible={showPickupDate}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowPickupDate(false)}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.2)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View className="bg-white rounded-xl p-4 w-11/12">
            <Calendar
              onDayPress={day => {
                setPickupDate(day.dateString);
                setShowPickupDate(false);
              }}
              markedDates={{
                [pickupDate || '']: {selected: true, selectedColor: '#FFD700'},
              }}
            />
          </View>
        </View>
      </Modal>

      {/* Dropoff Date Modal */}
      <Modal
        visible={showDropoffDate}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDropoffDate(false)}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.2)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View className="bg-white rounded-xl p-4 w-11/12">
            <Calendar
              onDayPress={day => {
                setDropoffDate(day.dateString);
                setShowDropoffDate(false);
              }}
              markedDates={{
                [dropoffDate || '']: {selected: true, selectedColor: '#FFD700'},
              }}
            />
          </View>
        </View>
      </Modal>

      {/* Pickup Time Modal */}
      <Modal
        visible={showPickupTime}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowPickupTime(false)}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.2)',
          }}>
          <View className="bg-white rounded-xl p-4 w-11/12 max-h-80">
            <FlatList
              data={pickupTimes}
              keyExtractor={item => item}
              renderItem={({item}) => (
                <TouchableOpacity
                  onPress={() => {
                    setPickupTime(item);
                    setShowPickupTime(false);
                  }}
                  className="px-4 py-3 border-b border-gray-100">
                  <Text className="text-base">{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

      {/* Dropoff Time Modal */}
      <Modal
        visible={showDropoffTime}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowPickupTime(false)}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.2)',
          }}>
          <View className="bg-white rounded-xl p-4 w-11/12 max-h-80">
            <FlatList
              data={dropoffTimes}
              keyExtractor={item => item}
              renderItem={({item}) => (
                <TouchableOpacity
                  onPress={() => {
                    setDropoffTime(item);
                    setShowDropoffTime(false);
                  }}
                  className="px-4 py-3 border-b border-gray-100">
                  <Text className="text-base">{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
