import randomIntBetween from '../randomIntBetween';

test('randomIntBetween', () => {
  const lowerBound = 0;
  const upperBound = 1000;
  for (let i = 0; i < 100; i += 1) {
    const random = randomIntBetween(lowerBound, upperBound);

    const expectation = (random >= lowerBound && random < upperBound);
    expect(expectation).toEqual(true);
  }
});

