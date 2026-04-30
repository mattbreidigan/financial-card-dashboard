import randomIntBetween from './randomIntBetween';

const getRandomFromList = list => list[randomIntBetween(0, list.length)];

export default getRandomFromList;
