import type {FC} from 'react';
import s from './UserAvatarCircle.module.scss';
import {cl} from '@/shared/utils/classNames';
import userImage from '@/shared/assets/images/userProfileImage.jpg';

interface IUserAvatarCircleProps {
  size?: 'small' | 'medium' | 'large';
}

const UserAvatarCircle: FC<IUserAvatarCircleProps> = ({size = 'small'}) => {
  return (
    <div className={cl(s.userAvatarCircle, {}, [s[size]])}>
      <img src={userImage} alt="user avatar"/>
    </div>
  );
};

export default UserAvatarCircle;