import {StyleSheet} from 'react-native';

export const cardsStyles = StyleSheet.create({
  cardsContainer: {
    marginBottom: 30,
  },
  cardsContentContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  card: {
    width: 160,
    height: 100,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  cardImage: {
    borderRadius: 16,
    resizeMode: 'cover',
  },
  addCardContent: {
    width: 40,
    height: 100,
    borderRadius: 16,
    padding: 2,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  addCard: {
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardType: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.8,
    fontWeight: '500',
  },
  cardNumber: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  cardAmount: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  addCardText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '300',
  },
});
