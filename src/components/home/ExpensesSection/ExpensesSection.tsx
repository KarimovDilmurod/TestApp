import React, {memo} from 'react';
import {View, Text} from 'react-native';
import {expensesSectionStyles} from './styles';

const ProgressBar = memo(() => {
  const segments = [
    {flex: 0.4, color: '#CC3F02'},
    {flex: 0.3, color: '#FE5900'},
    {flex: 0.2, color: '#FF9332'},
    {flex: 0.2, color: '#FFD8A5'},
  ];

  return (
    <View style={expensesSectionStyles.progressBarContainer}>
      {segments.map((segment, index) => (
        <View
          key={index}
          style={[
            expensesSectionStyles.progressBarSegment,
            {
              flex: segment.flex,
              backgroundColor: segment.color,
            },
          ]}
        />
      ))}
    </View>
  );
});

ProgressBar.displayName = 'ProgressBar';

const ExpensesSection = memo(() => (
  <View style={expensesSectionStyles.expensesContainer}>
    <View style={expensesSectionStyles.expensesHeader}>
      <View style={expensesSectionStyles.expensesTitleContainer}>
        <Text style={expensesSectionStyles.expensesTitle}>Expenses in</Text>
        <Text style={expensesSectionStyles.expensesMonth}> June</Text>
      </View>
      <Text style={expensesSectionStyles.expensesAmount}>$5,091</Text>
    </View>
    <ProgressBar />
  </View>
));

ExpensesSection.displayName = 'ExpensesSection';

export default ExpensesSection;

