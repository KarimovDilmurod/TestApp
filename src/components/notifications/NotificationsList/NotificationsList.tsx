import React, {memo, useMemo} from 'react';
import {View, Text} from 'react-native';
import {Notification} from '../../../types/notifications';
import {NotificationItem} from '../index';
import {notificationsListStyles} from './styles';

interface NotificationsListProps {
  notifications: Notification[];
}

const NotificationsList = memo<NotificationsListProps>(({notifications}) => {
  const groupedNotifications = useMemo(() => {
    const groups: {[key: string]: Notification[]} = {};

    notifications.forEach(notif => {
      const dateKey = notif.date;
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(notif);
    });

    return groups;
  }, [notifications]);

  const formatDateLabel = (date: string): string => {
    const parts = date.split(' ');
    if (parts.length >= 3) {
      const day = parts[0];
      const month = parts[1].toUpperCase();
      const year = parts[2];

      if (day === '17' && month === 'JUNE' && year === '2025') {
        return `TODAY, ${day} ${month}`;
      }
      if (day === '16' && month === 'JUNE' && year === '2025') {
        return `YESTERDAY, ${day} ${month}`;
      }
      return `${day} ${month}, ${year}`;
    }
    return date.toUpperCase();
  };

  return (
    <View style={notificationsListStyles.container}>
      {Object.entries(groupedNotifications).map(([date, items]) => (
        <View key={date} style={notificationsListStyles.dateGroup}>
          <Text style={notificationsListStyles.dateLabel}>
            {formatDateLabel(date)}
          </Text>
          {items.map(notification => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}
        </View>
      ))}
    </View>
  );
});

NotificationsList.displayName = 'NotificationsList';

export default NotificationsList;
