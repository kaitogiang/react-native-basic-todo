import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import MainTabNavigator from './navigators/AppNavigator';

export default function Root() {
  return (
    <NavigationContainer>
      <MainTabNavigator />
    </NavigationContainer>
  );
}
