import React from 'react';
import {View, Text, SafeAreaView} from 'react-native';
import {paymentsScreenStyles} from './paymentsScreenStyles';

const PaymentsScreen = () => {
  return (
    <SafeAreaView style={paymentsScreenStyles.container}>
      <View style={paymentsScreenStyles.content}>
        <Text style={paymentsScreenStyles.title}>Payments</Text>
      </View>
    </SafeAreaView>
  );
};

export default PaymentsScreen;

