import notifyBugsnag from './notifyBugsnag';
import Bugsnag from '@bugsnag/js';

describe('notifyBugsnag', () => {
  test('a simple error', () => {
    jest.spyOn(Bugsnag, 'notify');
    const error = new Error('Some error message');
    const notifiableError = notifyBugsnag({
      error,
      name: 'TestNameError',
    });
    expect(notifiableError.name).toBe('TestNameError');
    expect(notifiableError.message).toMatch(
      '{\n' +
        '  "name": "Error",\n' +
        '  "message": "Some error message",\n' +
        '  "stack": "Error: Some error message\\n ',
    );

    expect(Bugsnag.notify).toBeCalledTimes(1);
  });
  test('name with prefix', () => {
    const error = new Error('Some error message');
    const notifiableError = notifyBugsnag({
      error,
      name: 'TestNameError',
      prefix: 'Prefix',
    });
    expect(notifiableError.name).toBe('Prefix-TestNameError');
  });
});
