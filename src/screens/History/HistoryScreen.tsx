import React from 'react';
import {View, Text, SafeAreaView} from 'react-native';
import {historyScreenStyles} from './historyScreenStyles';

const HistoryScreen = () => {
  return (
    <SafeAreaView style={historyScreenStyles.container}>
      <View style={historyScreenStyles.content}>
        <Text style={historyScreenStyles.title}>History</Text>
      </View>
    </SafeAreaView>
  );
};

export default HistoryScreen;

