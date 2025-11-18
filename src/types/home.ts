import {ComponentType} from 'react';
import {ImageSourcePropType} from 'react-native';

export interface QuickAction {
  id: string;
  name: string;
  icon: ComponentType<any> | string;
}

export interface Transaction {
  id: string;
  name: string;
  type: string;
  amount: string;
  date: string;
  time: string;
  icon: ImageSourcePropType;
}

export interface CardData {
  type: string;
  number: string;
  amount: string;
  backgroundColor: string;
  backgroundImage?: any;
}
