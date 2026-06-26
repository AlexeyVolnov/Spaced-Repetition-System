import { render, screen, act, fireEvent } from '@testing-library/react';
import Sidebar from '@/widgets/Sidebar';
import AllProvidersForTests from '@/shared/lib/jest/AllProvidersForTests';

describe('Sidebar', () => {
  test('Sidebar render', () => {
    render(<Sidebar />, { wrapper: AllProvidersForTests });
    const sidebarElement = screen.getByTestId('sidebar');
    expect(sidebarElement).toBeInTheDocument();
  });
  test('toggle Sidebar', () => {
    render(<Sidebar />, { wrapper: AllProvidersForTests });
    const buttonToggle = screen.getByTestId('buttonToggle');
    fireEvent.click(buttonToggle);
    act(() => {
      expect(screen.getByTestId('sidebar')).toHaveClass('minimizeSidebar');
    });
  });
});
