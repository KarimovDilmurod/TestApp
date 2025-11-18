import React, {useMemo} from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import {
  Header,
  QuickActions,
  Cards,
  ExpensesSection,
  TransactionsSection,
} from '../../components/home';
import {QUICK_ACTIONS, TRANSACTIONS} from '../../constants/home';
import {homeStyles} from './homeStyles';

const HomeScreen = () => {
  const quickActions = useMemo(() => QUICK_ACTIONS, []);
  const transactions = useMemo(() => TRANSACTIONS, []);

  return (
    <SafeAreaView style={homeStyles.container}>
      <ScrollView
        style={homeStyles.scrollView}
        showsVerticalScrollIndicator={false}>
        <Header />

        <QuickActions actions={quickActions} />

        <Cards />

        <ExpensesSection />

        <TransactionsSection transactions={transactions} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

