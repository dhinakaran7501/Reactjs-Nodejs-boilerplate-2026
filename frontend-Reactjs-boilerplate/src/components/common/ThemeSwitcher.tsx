import { useDispatch, useSelector } from 'react-redux';
import { ReducerProps } from '../../@types/reducer';
import { toggleMode } from '../../store/reducers/common/theme.reducer';
import { ICONS } from '../../utils/icons';

export default function ThemeSwitcher() {
  const dispatch = useDispatch();
  const { mode } = useSelector((state: ReducerProps) => state.theme);

  const Icon = mode === 'light' ? ICONS.moon : ICONS.sun;

  return (
    <div
      className={`relative w-14 h-7 ${mode === 'dark' ? 'bg-gray-500' : 'bg-gray-300'}  rounded-full cursor-pointer flex items-center p-1`}
      onClick={() => dispatch(toggleMode())}
    >
      <div
        className={`absolute w-6 h-6 bg-[var(--bg-primary-color)] text-[var(--text-primary-color)] rounded-full shadow-md transform transition-transform ${
          mode === 'dark' ? 'translate-x-7' : 'translate-x-0'
        } flex items-center justify-center`}
      >
        <Icon />
      </div>
    </div>
  );
}
