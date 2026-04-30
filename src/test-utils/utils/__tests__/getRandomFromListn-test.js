import getRandomFromList from '../getRandomFromList';

test('getRandomFromList', () => {
  const list = [1, 2, 3, 4, 5, 'a', 'b', 'c'];
  const set = new Set(list);

  for (let i = 0; i < 100; i += 1) {
    const random = getRandomFromList(list);
    expect(set.has(random)).toEqual(true);
  }
});
