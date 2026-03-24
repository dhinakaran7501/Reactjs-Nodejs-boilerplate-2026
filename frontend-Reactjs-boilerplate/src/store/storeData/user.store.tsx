import { useSelector } from 'react-redux';
import { ReducerProps } from '../../@types/reducer';

export const useUserData = () => {
  return useSelector((state: ReducerProps) => state.user.userData);
};
