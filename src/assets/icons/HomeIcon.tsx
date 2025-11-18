import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface HomeIconProps {
  color?: string;
  size?: number;
}

const HomeIcon: React.FC<HomeIconProps> = ({color = '#FFFFFF', size = 21}) => {
  return (
    <Svg width={size} height="20" viewBox="0 0 21 20" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.125 8.25385L10.5 0.00384521L0.875 8.25385V19.1666H20.125V8.25385Z"
        fill={color === '#FE5900' ? '#FE5900' : '#FFFFFF'}
      />
    </Svg>
  );
};

export default HomeIcon;
