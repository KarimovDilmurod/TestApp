import {
  NavigationContainer,
  useNavigationContainerRef,
  DarkTheme,
} from '@react-navigation/native';
import React, {useRef} from 'react';
import {TNavigationParams} from '../types/navigation';
import TabNavigator from './TabNavigator';

const customDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#000000',
    card: '#000000',
    text: '#FFFFFF',
    border: '#1A1A1A',
    notification: '#FE5900',
  },
};

const Navigator = () => {
  const navigationRef = useNavigationContainerRef<TNavigationParams>();
  // @ts-ignore
  const routeNameRef = useRef();

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={customDarkTheme}
      onReady={() => {
        routeNameRef.current = navigationRef.getCurrentRoute()?.name;
      }}>
      <TabNavigator />
    </NavigationContainer>
  );
};

export default Navigator;
