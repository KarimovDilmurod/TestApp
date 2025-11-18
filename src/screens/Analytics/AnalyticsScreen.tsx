import React from 'react';
import {View, Text, SafeAreaView} from 'react-native';
import {analyticsScreenStyles} from './analyticsScreenStyles';

const AnalyticsScreen = () => {
  return (
    <SafeAreaView style={analyticsScreenStyles.container}>
      <View style={analyticsScreenStyles.content}>
        <Text style={analyticsScreenStyles.title}>Analytics</Text>
      </View>
    </SafeAreaView>
  );
};

export default AnalyticsScreen;

