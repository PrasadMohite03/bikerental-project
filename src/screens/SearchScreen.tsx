// import React, {useEffect, useState} from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   TextInput,
// } from 'react-native';
// import axios from 'axios';
// import {Dimensions} from 'react-native';
// import {insertMany} from '../../BikeRentalBackend/models/User';
// const {width} = Dimensions.get('window');

// interface Vehicle {
//   _id: string;
//   name: string;
//   image: string;
//   locations: string[];
//   calculatedPrice: number;
//   calculatedIncludedKm: number;
//   availability: {[key: string]: boolean};
// }

// const SearchScreen = ({route, navigation}: any) => {
//   const {pickupDate, pickupTime, dropoffDate, dropoffTime} = route.params;

//   const [vehicles, setVehicles] = useState<Vehicle[]>([]);
//   const [selectedLocations, setSelectedLocations] = useState<{
//     [key: string]: string;
//   }>({});
//   const [searchQuery, setSearchQuery] = useState('');

//   const [searchModalVisible, setSearchModalVisible] = useState(false);

//   // ─────────────────────────────────────────────
//   // FETCH VEHICLES FROM BACKEND
//   // ─────────────────────────────────────────────
//   useEffect(() => {
//     const fetchVehicles = async () => {
//       try {
//         const response = await axios.post(
//           'http://10.0.2.2:3000/api/vehicles/search',
//           {
//             startDate: pickupDate,
//             endDate: dropoffDate,
//             startTime: pickupTime,
//             endTime: dropoffTime,
//           },
//         );

//         const data: Vehicle[] = response.data;

//         console.log('Fetched Vehicles →', data); // ⭐ MUST PRINT

//         setVehicles(data);

//         const initial: any = {};
//         data.forEach(v => {
//           initial[v._id] = v.locations[0] || '';
//         });
//         setSelectedLocations(initial);
//       } catch (err) {
//         console.log('Error fetching vehicles', err);
//       }
//     };

//     fetchVehicles();
//   }, [pickupDate, pickupTime, dropoffDate, dropoffTime]); // ⭐ FIX HERE

//   // ─────────────────────────────────────────────
//   // SEARCH FILTERING
//   // ─────────────────────────────────────────────
//   const filteredVehicles = vehicles.filter(v =>
//     v.name.toLowerCase().includes(searchQuery.toLowerCase()),
//   );

//   // ─────────────────────────────────────────────
//   // UI
//   // ─────────────────────────────────────────────
//   return (
//     <View style={{flex: 1, backgroundColor: 'white', paddingHorizontal: 16}}>
//       {/* Header */}
//       <View style={{marginTop: 20}}>
//         <Text style={{fontWeight: 'bold', fontSize: 18, marginBottom: 3}}>
//           Pickup
//         </Text>
//         <Text>
//           {pickupDate} at {pickupTime}
//         </Text>

//         <Text
//           style={{
//             fontWeight: 'bold',
//             marginTop: 12,
//             fontSize: 18,
//             marginBottom: 3,
//           }}>
//           Dropoff
//         </Text>
//         <Text>
//           {dropoffDate} at {dropoffTime}
//         </Text>
//       </View>

//       {/* Search Box */}
//       <View
//         style={{
//           marginTop: 20,
//           backgroundColor: '#eee',
//           borderRadius: 10,
//           paddingHorizontal: 12,
//           paddingVertical: 8,
//         }}>
//         <TextInput
//           placeholder="Search by model"
//           value={searchQuery}
//           onChangeText={setSearchQuery}
//           style={{fontSize: 16}}
//         />
//       </View>

//       {/* Floating Search Button
//       <TouchableOpacity
//         onPress={() => setSearchModalVisible(true)}
//         style={{
//           position: 'absolute',
//           bottom: 20,
//           left: 20,
//           right: 20,
//           backgroundColor: '#222',
//           paddingVertical: 12,
//           borderRadius: 12,
//           alignItems: 'center',
//         }}>
//         <Text style={{color: 'white', fontWeight: 'bold', fontSize: 16}}>
//           Search by Model
//         </Text>
//       </TouchableOpacity> */}

//       {/* Vehicles List */}
//       <ScrollView style={{marginTop: 20}}>
//         {filteredVehicles.map(vehicle => (
//           <View
//             key={vehicle._id}
//             style={{
//               backgroundColor: '#f8f8f8',
//               padding: 12,
//               borderRadius: 12,
//               marginBottom: 16,
//             }}>
//             {/* Vehicle Name */}
//             <Text style={{fontWeight: 'bold', fontSize: 16}}>
//               {vehicle.name}
//             </Text>

//             <Image
//               source={{uri: vehicle.image}}
//               style={{
//                 width: width - 40, // ⭐ FIX: actual width, not "100%"
//                 height: 180,
//                 borderRadius: 10,
//                 alignSelf: 'center', // ⭐ prevents layout collapse
//                 backgroundColor: '#eee', // ⭐ debug placeholder
//               }}
//               resizeMode="cover"
//             />

//             {/* KM Limit */}
//             <Text style={{color: '#666'}}>
//               km limit {vehicle.calculatedIncludedKm} km
//             </Text>

//             {/* Dropdown Label */}
//             <Text style={{marginTop: 6, marginBottom: 4}}>Select Location</Text>

//             {/* Simple Dropdown substitute */}
//             <View
//               style={{
//                 borderWidth: 1,
//                 borderColor: '#ccc',
//                 padding: 8,
//                 borderRadius: 8,
//               }}>
//               <Text>{selectedLocations[vehicle._id]}</Text>
//             </View>

//             {/* Price */}
//             <Text style={{fontWeight: 'bold', marginTop: 8, fontSize: 16}}>
//               ₹ {vehicle.calculatedPrice}
//             </Text>

//             {/* Book Now Button */}
//             <TouchableOpacity
//               style={{
//                 backgroundColor: '#ffcc00',
//                 paddingVertical: 10,
//                 borderRadius: 10,
//                 marginTop: 12,
//               }}
//               onPress={() =>
//                 navigation.navigate('RideConfirmation', {
//                   selectedVehicle: item,
//                   pickupDate,
//                   pickupTime,
//                   dropoffDate,
//                   dropoffTime,
//                   location: selectedLocations[item._id],
//                 })
//               }>
//               <Text
//                 style={{
//                   textAlign: 'center',
//                   fontWeight: 'bold',
//                   color: 'black',
//                 }}>
//                 BOOK NOW
//               </Text>
//             </TouchableOpacity>
//           </View>
//         ))}
//       </ScrollView>

//       {/* SEARCH BY MODEL MODAL */}
//       {searchModalVisible && (
//         <View
//           style={{
//             position: 'absolute',
//             top: 0,
//             left: 0,
//             right: 0,
//             bottom: 0,
//             backgroundColor: 'white',
//             padding: 20,
//           }}>
//           {/* Close Button */}
//           <TouchableOpacity
//             onPress={() => setSearchModalVisible(false)}
//             style={{alignSelf: 'flex-end', marginBottom: 10}}>
//             <Text style={{fontSize: 18}}>✕</Text>
//           </TouchableOpacity>

//           {/* Search Box */}
//           <TextInput
//             placeholder="Search by model"
//             value={searchQuery}
//             onChangeText={setSearchQuery}
//             style={{
//               backgroundColor: '#eee',
//               borderRadius: 12,
//               paddingHorizontal: 12,
//               paddingVertical: 10,
//               fontSize: 16,
//             }}
//           />

//           <ScrollView style={{marginTop: 20}}>
//             {filteredVehicles.length === 0 ? (
//               <Text>No matching vehicles</Text>
//             ) : (
//               filteredVehicles.map(item => (
//                 <TouchableOpacity
//                   key={item._id}
//                   style={{
//                     backgroundColor: '#f5f5f5',
//                     padding: 12,
//                     borderRadius: 10,
//                     marginBottom: 16,
//                   }}
//                   onPress={() => {
//                     setSearchModalVisible(false);
//                     navigation.navigate('RideConfirmation', {
//                       selectedVehicle: item,
//                     });
//                   }}>
//                   <Text style={{fontWeight: 'bold', fontSize: 16}}>
//                     {item.name}
//                   </Text>

//                   <Image
//                     source={{uri: item.image}}
//                     style={{
//                       width: width - 60,
//                       height: 140,
//                       borderRadius: 10,
//                       backgroundColor: '#ddd',
//                       alignSelf: 'center',
//                       marginTop: 8,
//                     }}
//                     resizeMode="cover"
//                   />
//                 </TouchableOpacity>
//               ))
//             )}
//           </ScrollView>
//         </View>
//       )}
//     </View>
//   );
// };

// export default SearchScreen;

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import axios from 'axios';
import {Dimensions} from 'react-native';
import ROUTES from '../navigations/routes/Routes';
const {width} = Dimensions.get('window');

interface Vehicle {
  _id: string;
  name: string;
  image: string;
  locations: string[];
  calculatedPrice: number;
  calculatedIncludedKm: number;
  availability: {[key: string]: boolean};
}

const SearchScreen = ({route, navigation}: any) => {
  const {pickupDate, pickupTime, dropoffDate, dropoffTime} = route.params;

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<{
    [key: string]: string;
  }>({});
  const [searchQuery, setSearchQuery] = useState('');

  const [searchModalVisible, setSearchModalVisible] = useState(false);

  // Fetch Vehicles
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await axios.post(
          'http://10.0.2.2:3000/api/vehicles/search',
          {
            startDate: pickupDate,
            endDate: dropoffDate,
            startTime: pickupTime,
            endTime: dropoffTime,
          },
        );

        const data: Vehicle[] = response.data;
        setVehicles(data);

        const initial: any = {};
        data.forEach(item => {
          initial[item._id] = item.locations[0] || '';
        });
        setSelectedLocations(initial);
      } catch (err) {
        console.log('Error fetching vehicles', err);
      }
    };

    fetchVehicles();
  }, [pickupDate, pickupTime, dropoffDate, dropoffTime]);

  const filteredVehicles = vehicles.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <View style={{flex: 1, backgroundColor: 'white', paddingHorizontal: 16}}>
      {/* Header */}
      <View style={{marginTop: 20}}>
        <Text style={{fontWeight: 'bold', fontSize: 18, marginBottom: 3}}>
          Pickup
        </Text>
        <Text>
          {pickupDate} at {pickupTime}
        </Text>

        <Text
          style={{
            fontWeight: 'bold',
            marginTop: 12,
            fontSize: 18,
            marginBottom: 3,
          }}>
          Dropoff
        </Text>
        <Text>
          {dropoffDate} at {dropoffTime}
        </Text>
      </View>

      {/* Search Box */}
      <View
        style={{
          marginTop: 20,
          backgroundColor: '#eee',
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 8,
        }}>
        <TextInput
          placeholder="Search by model"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={{fontSize: 16}}
        />
      </View>

      {/* Vehicles List */}
      <ScrollView style={{marginTop: 20}}>
        {filteredVehicles.map(item => (
          <View
            key={item._id}
            style={{
              backgroundColor: '#f8f8f8',
              padding: 12,
              borderRadius: 12,
              marginBottom: 16,
            }}>
            {/* Bike Name */}
            <Text style={{fontWeight: 'bold', fontSize: 16}}>{item.name}</Text>

            {/* Image */}
            <Image
              source={{uri: item.image}}
              style={{
                width: width - 40,
                height: 180,
                borderRadius: 10,
                alignSelf: 'center',
                backgroundColor: '#eee',
              }}
              resizeMode="cover"
            />

            {/* KM Limit */}
            <Text style={{color: '#666'}}>
              km limit {item.calculatedIncludedKm} km
            </Text>

            {/* Dropdown Label */}
            <Text style={{marginTop: 6, marginBottom: 4}}>Select Location</Text>

            {/* Fake Dropdown */}
            <View
              style={{
                borderWidth: 1,
                borderColor: '#ccc',
                padding: 8,
                borderRadius: 8,
              }}>
              <Text>{selectedLocations[item._id]}</Text>
            </View>

            {/* Price */}
            <Text style={{fontWeight: 'bold', marginTop: 8, fontSize: 16}}>
              ₹ {item.calculatedPrice}
            </Text>

            {/* Book Now Button */}
            <TouchableOpacity
              style={{
                backgroundColor: '#ffcc00',
                paddingVertical: 10,
                borderRadius: 10,
                marginTop: 12,
              }}
              onPress={() =>
                navigation.navigate(ROUTES.RIDECONFIRMATION, {
                  selectedVehicle: item,
                  pickupDate,
                  pickupTime,
                  dropoffDate,
                  dropoffTime,
                  location: selectedLocations[item._id],
                })
              }>
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: 'bold',
                  color: 'black',
                }}>
                BOOK NOW
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Modal */}
      {searchModalVisible && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'white',
            padding: 20,
          }}>
          <TouchableOpacity
            onPress={() => setSearchModalVisible(false)}
            style={{alignSelf: 'flex-end', marginBottom: 10}}>
            <Text style={{fontSize: 18}}>✕</Text>
          </TouchableOpacity>

          <TextInput
            placeholder="Search by model"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={{
              backgroundColor: '#eee',
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              fontSize: 16,
            }}
          />

          <ScrollView style={{marginTop: 20}}>
            {filteredVehicles.map(item => (
              <TouchableOpacity
                key={item._id}
                style={{
                  backgroundColor: '#f5f5f5',
                  padding: 12,
                  borderRadius: 10,
                  marginBottom: 16,
                }}
                onPress={() => {
                  setSearchModalVisible(false);
                  navigation.navigate(ROUTES.RIDECONFIRMATION, {
                    selectedVehicle: item,
                    pickupDate,
                    pickupTime,
                    dropoffDate,
                    dropoffTime,
                    location: selectedLocations[item._id],
                  });
                }}>
                <Text style={{fontWeight: 'bold', fontSize: 16}}>
                  {item.name}
                </Text>

                <Image
                  source={{uri: item.image}}
                  style={{
                    width: width - 60,
                    height: 140,
                    borderRadius: 10,
                    backgroundColor: '#ddd',
                    alignSelf: 'center',
                    marginTop: 8,
                  }}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

export default SearchScreen;
