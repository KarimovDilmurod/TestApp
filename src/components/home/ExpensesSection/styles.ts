import {StyleSheet} from 'react-native';

export const expensesSectionStyles = StyleSheet.create({
  expensesContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  expensesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  expensesTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expensesTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  expensesMonth: {
    color: '#FE5900',
    fontSize: 16,
    fontWeight: '600',
  },
  expensesAmount: {
    color: '#999999',
    fontSize: 18,
    fontWeight: '700',
  },
  progressBarContainer: {
    marginTop: 8,
    flexDirection: 'row',
    height: 8,
    gap: 4,
  },
  progressBarSegment: {
    height: '100%',
    borderRadius: 4,
  },
});

