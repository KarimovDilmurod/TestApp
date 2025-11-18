import {Notification, NotificationCategory} from '../types/notifications';

export const NOTIFICATION_CATEGORIES: NotificationCategory[] = [
  {id: 'all', name: 'All'},
  {id: 'payments', name: 'Payments'},
  {id: 'system', name: 'System'},
  {id: 'delivery', name: 'Delivery'},
  {id: 'travel', name: 'Travel'},
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Received from Anna',
    amount: '+$110',
    cardInfo: 'Debit •• 4385',
    balance: '$4,098.12',
    date: '17 June 2025',
    time: '17:49',
    category: 'Payments',
    icon: require('../assets/images/3.png'),
    isRead: false,
    type: 'payment',
  },
  {
    id: '2',
    title: 'See our limited offer!',
    description: "Would you like to visit new countries? Maybe it's your time!",
    date: '16 June 2025',
    time: '23:08',
    category: 'Travel',
    icon: require('../assets/images/7.png'),
    isRead: true,
    type: 'offer',
  },
  {
    id: '3',
    title: 'Sent to •• 2041',
    amount: '-$14.62',
    cardInfo: 'Debit •• 4385',
    balance: '$3,987.5',
    date: '16 June 2025',
    time: '06:18',
    category: 'Payments',
    icon: require('../assets/images/6.png'),
    isRead: true,
    type: 'payment',
  },
  {
    id: '4',
    title: 'New login into account',
    description:
      'You have logged in from a new location: iOS 26.0.1 • 109.255.84.7 • Spain',
    date: '24 March 2025',
    time: '15:44',
    category: 'Security',
    icon: require('../assets/images/5.png'),
    isRead: true,
    type: 'security',
  },
];
