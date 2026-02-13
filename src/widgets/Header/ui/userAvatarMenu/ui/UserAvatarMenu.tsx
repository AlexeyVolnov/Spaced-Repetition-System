import type {FC} from 'react';
import s from './UserAvatarMenu.module.scss';
import UserAvatarCircle from '@/shared/ui/UserAvatarCircle';

interface IUserAvatarMenuProps {
}

const UserAvatarMenu: FC<IUserAvatarMenuProps> = ({}) => {
  return (
    <div className={s.userAvatarMenu}>
      <div className={s.userInfo}>
        <p className={s.userFIO}>VolnovA</p>
        <p className={s.userEmail}>lexa1313.lexa@gmail.com</p>
      </div>
      <UserAvatarCircle size={'small'}/>
    </div>
  );
};

export default UserAvatarMenu;