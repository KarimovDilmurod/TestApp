import React from 'react';
import Svg, {Path} from 'react-native-svg';

interface UserIconProps {
  color?: string;
  width?: number;
  height?: number;
}

const NextIcon: React.FC<UserIconProps> = ({
  color = '#FFFFFF',
  height = 10,
  width,
}) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 6 10" fill="none">
      <Path
        d="M0.530334 0.530327L4.53033 4.53033L0.530334 8.53033"
        stroke={color}
        strokeWidth="1.5"
      />
    </Svg>
  );
};

export default NextIcon;
