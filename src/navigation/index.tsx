import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import React, {useRef} from 'react';
import {TNavigationParams} from '../types/navigation';
import TabNavigator from './TabNavigator';

const Navigator = () => {
  const navigationRef = useNavigationContainerRef<TNavigationParams>();
  // @ts-ignore
  const routeNameRef = useRef();

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => {
        routeNameRef.current = navigationRef.getCurrentRoute()?.name;
      }}>
      <TabNavigator />
    </NavigationContainer>
  );
};

export default Navigator;
