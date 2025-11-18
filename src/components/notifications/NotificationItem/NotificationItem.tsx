import React, {memo} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {Notification} from '../../../types/notifications';
import {notificationItemStyles} from './styles';

interface NotificationItemProps {
  notification: Notification;
}

const NotificationItem = memo<NotificationItemProps>(({notification}) => {
  return (
    <TouchableOpacity
      style={notificationItemStyles.container}
      activeOpacity={0.7}>
      <View style={notificationItemStyles.iconContainer}>
        <Image
          source={notification.icon}
          style={notificationItemStyles.icon}
          resizeMode="cover"
        />
      </View>
      <View style={notificationItemStyles.content}>
        <Text style={notificationItemStyles.title}>{notification.title}</Text>
        {notification.description && (
          <Text style={notificationItemStyles.description}>
            {notification.description}
          </Text>
        )}
        {notification.amount && (
          <Text style={notificationItemStyles.amount}>{notification.amount}</Text>
        )}
        {notification.cardInfo && (
          <View style={notificationItemStyles.cardInfo}>
            <Text style={notificationItemStyles.cardInfoText}>
              {notification.cardInfo}
            </Text>
            {notification.balance && (
              <Text style={notificationItemStyles.balance}>
                {notification.balance}
              </Text>
            )}
          </View>
        )}
        <View style={notificationItemStyles.footer}>
          <Text style={notificationItemStyles.dateTime}>
            {notification.date}, {notification.time}
          </Text>
          <Text style={notificationItemStyles.category}>
            {notification.category}
          </Text>
        </View>
      </View>
      {!notification.isRead && (
        <View style={notificationItemStyles.unreadDot} />
      )}
    </TouchableOpacity>
  );
});

NotificationItem.displayName = 'NotificationItem';

export default NotificationItem;

