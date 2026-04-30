import dayjs from 'dayjs';

export function sortArrayByDate<T extends { date: string }>(
  array: Array<T>,
  dir: 'asc' | 'desc',
): T[] {
  if (dir === 'asc') {
    return array.sort((a, b) => dayjs(a.date).diff(dayjs(b.date)));
  }
  return array.sort((a, b) => dayjs(b.date).diff(dayjs(a.date)));
}
