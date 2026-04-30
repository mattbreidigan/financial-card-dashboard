import { render, screen } from '@testing-library/react';
import {
  PasswordValidatorItem,
  validatePasswordComplexity,
} from '../PasswordValidator';

describe('PasswordValidator component & utilities tests', () => {
  test('validatePasswordComplexity checks for at least one letter', () => {
    expect(validatePasswordComplexity('').hasOneLetter).toBeFalsy();
    expect(validatePasswordComplexity('1').hasOneLetter).toBeFalsy();
    expect(validatePasswordComplexity('@').hasOneLetter).toBeFalsy();
    expect(validatePasswordComplexity('a').hasOneLetter).toBeTruthy();
  });

  test('validatePasswordComplexity checks for at least eight characters', () => {
    expect(validatePasswordComplexity('').hasEightChars).toBeFalsy();
    expect(validatePasswordComplexity('abc').hasEightChars).toBeFalsy();
    expect(validatePasswordComplexity('abc12345').hasEightChars).toBeTruthy();
    expect(validatePasswordComplexity('abc1234456').hasEightChars).toBeTruthy();
  });

  test('validatePasswordComplexity checks for at least one number or special character', () => {
    expect(validatePasswordComplexity('').hasOneNumOrSpecialChar).toBeFalsy();
    expect(
      validatePasswordComplexity('abc').hasOneNumOrSpecialChar,
    ).toBeFalsy();
    expect(
      validatePasswordComplexity('abc1').hasOneNumOrSpecialChar,
    ).toBeTruthy();
    expect(
      validatePasswordComplexity('abc!').hasOneNumOrSpecialChar,
    ).toBeTruthy();
    expect(
      validatePasswordComplexity('abc!@').hasOneNumOrSpecialChar,
    ).toBeTruthy();
  });

  test('validatePasswordComplexity.isValid is true only if the password meets the complexity criteria', () => {
    expect(validatePasswordComplexity('').isValid).toBeFalsy();
    expect(validatePasswordComplexity('a').isValid).toBeFalsy();
    expect(validatePasswordComplexity('1').isValid).toBeFalsy();
    expect(validatePasswordComplexity('@').isValid).toBeFalsy();
    expect(validatePasswordComplexity('abcdef').isValid).toBeFalsy();
    expect(validatePasswordComplexity('123456').isValid).toBeFalsy();
    expect(validatePasswordComplexity('123!@#').isValid).toBeFalsy();
    expect(validatePasswordComplexity('abcde123').isValid).toBeTruthy();
    expect(validatePasswordComplexity('abcde@12').isValid).toBeTruthy();
    expect(validatePasswordComplexity('abcde12@').isValid).toBeTruthy();
  });

  test('PasswordValidatorItem shows a grey check mark if the item is not valid', () => {
    render(<PasswordValidatorItem label="Invalid Item" valid={false} />);
    const checkIcon = screen.getByRole('img');
    expect(checkIcon).toHaveClass('ink-30');
  });

  test('PasswordValidatorItem shows a green check mark if the item is valid', () => {
    render(<PasswordValidatorItem label="Valid Item" valid={true} />);
    const checkIcon = screen.getByRole('img');
    expect(checkIcon).toHaveClass('green');
  });
});
