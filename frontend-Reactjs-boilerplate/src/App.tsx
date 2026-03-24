import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import MetaHeader from './components/common/MetaHeader';
import Loader from './components/common/Loader';
import { useSelector } from 'react-redux';
import { ReducerProps } from './@types/reducer';
import { useEffect } from 'react';

export default function App() {
  const isVisible = useSelector((state: ReducerProps) => state.loader.isVisible);
  const { color, mode } = useSelector((state: ReducerProps) => state.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', `${mode}-${color}`);
  }, [color, mode]);

  return (
    <>
      <MetaHeader />
      <RouterProvider router={router} />
      <Loader isVisible={isVisible} />
    </>
  );
}
