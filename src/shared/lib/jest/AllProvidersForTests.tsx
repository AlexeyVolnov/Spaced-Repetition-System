import { ReactNode, FC } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/shared/config/i18n/i18nForTests';

interface IAllProvidersForTestsProps {
  children: ReactNode;
}

const AllProvidersForTests: FC<IAllProvidersForTestsProps> = ({ children }) => {
  return (
    <MemoryRouter>
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    </MemoryRouter>
  );
};

export default AllProvidersForTests;
