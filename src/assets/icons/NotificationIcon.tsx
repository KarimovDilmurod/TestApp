import React from 'react';
import Svg, {Path, Circle} from 'react-native-svg';

interface NotificationIconProps {
  color?: string;
  size?: number;
  hasNotification?: boolean;
}

const NotificationIcon: React.FC<NotificationIconProps> = ({
  color = '#FFFFFF',
  size = 24,
  hasNotification = false,
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M13.73 21a2 2 0 0 1-3.46 0"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {hasNotification && (
        <Circle cx="18" cy="6" r="4" fill="#FE5900" />
      )}
    </Svg>
  );
};

export default NotificationIcon;

