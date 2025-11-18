import {StyleSheet} from 'react-native';

export const notificationItemStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginBottom: 8,
    position: 'relative',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 12,
  },
  icon: {
    width: 42,
    height: 42,
  },
  content: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  description: {
    color: '#999999',
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  amount: {
    color: '#FE5900',
    fontSize: 21,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  cardInfoText: {
    color: '#AEAEAE',
    fontSize: 14,
  },
  balance: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateTime: {
    color: '#999999',
    fontSize: 12,
  },
  category: {
    color: '#999999',
    fontSize: 12,
  },
  unreadDot: {
    position: 'absolute',
    right: 12,
    top: 16,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FE5900',
  },
});
