export interface ReducerProps {
  user: UserDataProps;
  loader: LoaderDataProps;
  theme: ThemeReducerProps;
}

export type UserDataProps = {
  userData: {
    email: string;
    password: string;
  };
};

export type LoaderDataProps = {
  isVisible: boolean;
  loadingCount: number;
};

export type ThemeReducerProps = {
  mode: 'dark' | 'light';
  color: string;
};
