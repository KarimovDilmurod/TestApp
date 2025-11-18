import {QuickAction, Transaction, CardData} from '../types/home';
import {SharpIcon, TransIcon, BonIcon, AcsIcon} from '../assets/icons';

export const QUICK_ACTIONS: QuickAction[] = [
  {id: '1', name: 'Travel', icon: SharpIcon},
  {id: '2', name: 'Delivery', icon: TransIcon},
  {id: '3', name: 'Bonuses', icon: BonIcon},
  {id: '4', name: 'Support', icon: AcsIcon},
];

export const TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    name: 'Matthew Billson',
    type: 'Money Transfer',
    amount: '$56.19',
    date: 'Jun 9',
    time: '12:08',
    icon: require('../assets/images/4.png'),
  },
  {
    id: '2',
    name: 'Starbucks',
    type: 'Food',
    amount: '$122.47',
    date: 'Jun 8',
    time: '19:21',
    icon: require('../assets/images/1.png'),
  },
  {
    id: '3',
    name: 'Netflix',
    type: 'Entertainment',
    amount: '$13.17',
    date: 'Jun 8',
    time: '08:53',
    icon: require('../assets/images/2.png'),
  },
];

export const CARDS: CardData[] = [
  {
    type: 'Debit',
    number: '•• 4385',
    amount: '$4,098.12',
    backgroundColor: '#FE5900',
  },
  {
    type: 'Virtual',
    number: '•• 9081',
    amount: '$14.71',
    backgroundColor: '#2A2A2A',
  },
];
