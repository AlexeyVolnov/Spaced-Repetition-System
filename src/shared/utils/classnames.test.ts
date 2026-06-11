import { cl } from './classNames';

describe('classnames test', () => {
  test('without mod and additional', () => {
    expect(cl('class1')).toBe('class1');
  });
  test('without additional', () => {
    expect(cl('class1', { class2: true })).toBe('class1 class2');
  });
  test('with the mod disabled', () => {
    expect(cl('class1', { class2: false })).toBe('class1');
  });
  test('with on all classes', () => {
    expect(cl('class1', { class2: true }, ['class3', 'class4'])).toBe(
      'class1 class2 class3 class4'
    );
  });
  test('only additional', () => {
    expect(cl('', {}, ['class1', 'class2'])).toBe('class1 class2');
  });
});
