import React, {memo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {TStackParams} from '../../../types/navigation';
import {headerStyles} from './styles';
import {NextIcon, UserIcon, NotificationIcon} from '../../../assets/icons';

type NavigationProp = StackNavigationProp<TStackParams>;

const Header = memo(() => {
  const navigation = useNavigation<NavigationProp>();

  const handleNotificationPress = () => {
    navigation.navigate('NotificationsScreen');
  };

  return (
    <View style={headerStyles.header}>
      <TouchableOpacity style={headerStyles.profileButton} activeOpacity={0.7}>
        <UserIcon />
      </TouchableOpacity>
      <TouchableOpacity
        style={headerStyles.profileNameContainer}
        activeOpacity={0.7}>
        <Text style={headerStyles.profileName}>Charlotte</Text>
        <View style={headerStyles.chevron}>
          <NextIcon />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={headerStyles.menuButton}
        onPress={handleNotificationPress}
        activeOpacity={0.7}>
        <NotificationIcon hasNotification={true} />
      </TouchableOpacity>
    </View>
  );
});

Header.displayName = 'Header';

export default Header;
