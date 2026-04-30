import randomId from '../randomId';

test('randomId generates a random id between 0 and 100000', () => {
  for (let i = 0; i < 100; i += 1) {
    const random = randomId();

    const expectation = (random >= 0 && random <= 100000);
    expect(expectation).toEqual(true);
  }
});
