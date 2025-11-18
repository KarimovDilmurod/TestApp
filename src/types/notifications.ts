import {ImageSourcePropType} from 'react-native';

export interface Notification {
  id: string;
  title: string;
  description?: string;
  amount?: string;
  cardInfo?: string;
  balance?: string;
  date: string;
  time: string;
  category: 'Payments' | 'System' | 'Delivery' | 'Travel' | 'Security';
  icon: ImageSourcePropType;
  isRead: boolean;
  type?: 'payment' | 'offer' | 'security';
}

export interface NotificationCategory {
  id: string;
  name: string;
}

