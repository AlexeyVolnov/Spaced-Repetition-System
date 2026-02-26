import { describe, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import Greeting from '@/shared/ui/Greeting/Greeting';

describe('Greeting', () => {
  test('отображает приветствие с именем', () => {
    const name = 'Alex';
    render(<Greeting name={name} />);
    expect(screen.getByText(`Привет, ${name}`)).toBeInTheDocument();
  });
});
