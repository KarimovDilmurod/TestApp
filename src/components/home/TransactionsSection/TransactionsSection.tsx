import React, {memo, useMemo} from 'react';
import {View, Text, Image} from 'react-native';
import {Transaction} from '../../../types/home';
import {transactionsSectionStyles} from './styles';

interface TransactionItemProps {
  transaction: Transaction;
  index: number;
}

const TransactionItem = memo<TransactionItemProps>(({transaction, index}) => {
  const dotColors = ['#CC3F02', '#FE5900', '#FF9332'];
  const dotColor = dotColors[index % dotColors.length];

  return (
    <View style={transactionsSectionStyles.transactionItem}>
      <View style={transactionsSectionStyles.transactionIcon}>
        <Image
          source={transaction.icon}
          style={transactionsSectionStyles.transactionIconImage}
          resizeMode="cover"
        />
      </View>
      <View style={transactionsSectionStyles.transactionInfo}>
        <Text style={transactionsSectionStyles.transactionName}>
          {transaction.name}
        </Text>
        <View style={transactionsSectionStyles.transactionTypeContainer}>
          <View
            style={[
              transactionsSectionStyles.transactionDot,
              {backgroundColor: dotColor},
            ]}
          />
          <Text style={transactionsSectionStyles.transactionType}>
            {transaction.type}
          </Text>
        </View>
      </View>
      <View style={transactionsSectionStyles.transactionRight}>
        <Text style={transactionsSectionStyles.transactionAmount}>
          {transaction.amount}
        </Text>
        <Text style={transactionsSectionStyles.transactionDate}>
          {transaction.date}, {transaction.time}
        </Text>
      </View>
    </View>
  );
});

TransactionItem.displayName = 'TransactionItem';

interface TransactionsSectionProps {
  transactions: Transaction[];
}

const TransactionsSection = memo<TransactionsSectionProps>(({transactions}) => {
  const todayTransactions = useMemo(
    () => transactions.filter(t => t.date === 'Jun 9'),
    [transactions],
  );
  const yesterdayTransactions = useMemo(
    () => transactions.filter(t => t.date === 'Jun 8'),
    [transactions],
  );

  let globalIndex = 0;

  return (
    <View style={transactionsSectionStyles.transactionsContainer}>
      <Text style={transactionsSectionStyles.sectionTitle}>Today</Text>
      {todayTransactions.map(transaction => {
        const index = globalIndex++;
        return (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            index={index}
          />
        );
      })}

      <Text
        style={[
          transactionsSectionStyles.sectionTitle,
          transactionsSectionStyles.sectionTitleMargin,
        ]}>
        Yesterday
      </Text>
      {yesterdayTransactions.map(transaction => {
        const index = globalIndex++;
        return (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            index={index}
          />
        );
      })}
    </View>
  );
});

TransactionsSection.displayName = 'TransactionsSection';

export default TransactionsSection;

