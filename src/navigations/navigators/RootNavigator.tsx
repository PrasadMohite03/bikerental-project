import {StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer, NavigationState} from '@react-navigation/native';
import ROUTES from '../routes/Routes';
import BottomTabNavigator from './BottomTabNavigator';
import AuthStackNavigator from './AuthStackNavigator';
import {RootStackParamList} from '../routes/types';
import {
  navigationRef,
  parseAndLogRoute,
  setIsNavigationReady,
} from '../Navigation';
import Logger from '../../utils/Logger';
import { useAuth } from '../../contexts/AuthContex';
import SearchScreen from '../../screens/SearchScreen';
import RideConfirmationScreen from '../../screens/RideConfirmationScreen';
import BookingConfirmationScreen from '../../screens/BookingConfirmationScreen';

const AppContent = () => {
  const Stack = createNativeStackNavigator<RootStackParamList>();
  const {isAuthenticated} = useAuth();
  const handleStateChange = (state: NavigationState | undefined) => {
    Logger.info('Navigation State Changed', {state, isAuthenticated});
    parseAndLogRoute(state);
  };

  useEffect(() => {
    if (navigationRef.current?.isReady()) {
      Logger.info('Navigation is ready');
    }
  }, []);
  return (
    <NavigationContainer
      ref={navigationRef}
      onStateChange={handleStateChange}
      onReady={setIsNavigationReady}>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {isAuthenticated ? (
          <>
          <Stack.Screen
            name={ROUTES.MAIN_TABS}
            component={BottomTabNavigator}
          />
          <Stack.Screen
            name={ROUTES.SEARCH}
            component={SearchScreen}
          />
          <Stack.Screen
            name={ROUTES.RIDECONFIRMATION}
            component={RideConfirmationScreen}
          />
          <Stack.Screen
            name={ROUTES.BOOKCONFIMRAITON}
            component={BookingConfirmationScreen}
          />
          </>
        ) : (
          <Stack.Screen name={ROUTES.ROOT} component={AuthStackNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const RootNavigator = () => {
  return <AppContent />;
};

export default RootNavigator;

const styles = StyleSheet.create({});
