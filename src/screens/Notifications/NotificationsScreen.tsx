import React, {useMemo, useState} from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import {Header} from '../../components/notifications';
import {CategoryTabs} from '../../components/notifications';
import {NotificationsList} from '../../components/notifications';
import {
  NOTIFICATIONS,
  NOTIFICATION_CATEGORIES,
} from '../../constants/notifications';
import {notificationsScreenStyles} from './styles';

const NotificationsScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const notifications = useMemo(() => NOTIFICATIONS, []);
  const categories = useMemo(() => NOTIFICATION_CATEGORIES, []);

  const filteredNotifications = useMemo(() => {
    if (selectedCategory === 'all') {
      return notifications;
    }
    return notifications.filter(
      notif => notif.category.toLowerCase() === selectedCategory,
    );
  }, [notifications, selectedCategory]);

  return (
    <SafeAreaView style={notificationsScreenStyles.container}>
      <Header />
      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <ScrollView
        style={notificationsScreenStyles.scrollView}
        showsVerticalScrollIndicator={false}>
        <NotificationsList notifications={filteredNotifications} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsScreen;
