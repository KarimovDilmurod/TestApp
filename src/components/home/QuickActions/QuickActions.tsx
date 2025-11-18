import React, {memo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {QuickAction} from '../../../types/home';
import {quickActionsStyles} from './styles';

interface QuickActionItemProps {
  action: QuickAction;
}

const QuickActionItem = memo<QuickActionItemProps>(({action}) => {
  const isStringIcon = typeof action.icon === 'string';

  return (
    <TouchableOpacity
      style={quickActionsStyles.quickActionItem}
      activeOpacity={0.7}>
      <View style={quickActionsStyles.quickActionIcon}>
        {isStringIcon ? (
          <Text style={quickActionsStyles.quickActionIconText}>
            {action.icon as string}
          </Text>
        ) : (
          React.createElement(action.icon as React.ComponentType<any>)
        )}
      </View>
      <Text style={quickActionsStyles.quickActionText}>{action.name}</Text>
    </TouchableOpacity>
  );
});

QuickActionItem.displayName = 'QuickActionItem';

interface QuickActionsProps {
  actions: QuickAction[];
}

const QuickActions = memo<QuickActionsProps>(({actions}) => (
  <View style={quickActionsStyles.quickActionsContainer}>
    {actions.map(action => (
      <QuickActionItem key={action.id} action={action} />
    ))}
  </View>
));

QuickActions.displayName = 'QuickActions';

export default QuickActions;

