import React, {memo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {headerStyles} from './styles';
import {NextIcon} from '../../../assets/icons';

const Header = memo(() => {
  const navigation = useNavigation();

  return (
    <View style={headerStyles.container}>
      <TouchableOpacity
        style={headerStyles.backButton}
        onPress={() => navigation.goBack()}
        activeOpacity={0.7}>
        <View style={headerStyles.backIcon}>
          <NextIcon width={12} height={18} />
        </View>
      </TouchableOpacity>

      <View style={headerStyles.titleContainer}>
        <Text style={headerStyles.title}>Notifications</Text>
      </View>

      <View style={headerStyles.rightPlaceholder} />
    </View>
  );
});

Header.displayName = 'Header';

export default Header;
