import {StyleSheet} from 'react-native';

export const categoryTabsStyles = StyleSheet.create({
  container: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
  },
  contentContainer: {
    paddingHorizontal: 16,
    gap: 12,
    paddingBottom: 0,
  },
  tab: {
    paddingBottom: 12,
    position: 'relative',
    minWidth: 60,
  },
  tabText: {
    color: '#999999',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  tabTextSelected: {
    color: '#FE5900',
    fontWeight: '600',
  },
  underline: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#FE5900',
    borderRadius: 1,
  },
});
