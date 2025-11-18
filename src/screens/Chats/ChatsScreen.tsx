import React from 'react';
import {View, Text, SafeAreaView} from 'react-native';
import {chatsScreenStyles} from './chatsScreenStyles';

const ChatsScreen = () => {
  return (
    <SafeAreaView style={chatsScreenStyles.container}>
      <View style={chatsScreenStyles.content}>
        <Text style={chatsScreenStyles.title}>Chats</Text>
      </View>
    </SafeAreaView>
  );
};

export default ChatsScreen;

