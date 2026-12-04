import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatTimeWithGMT } from '../src/utils/clock.ts';

test('formats a time with its GMT offset for a given zone', () => {
  const winter = new Date('2026-01-15T12:34:56Z');
  assert.deepEqual(formatTimeWithGMT(winter, 'Europe/Paris'), {
    time: '13:34:56',
    gmtStr: 'GMT+1',
  });
  assert.deepEqual(formatTimeWithGMT(new Date('2026-07-15T12:34:56Z'), 'Europe/Paris'), {
    time: '14:34:56',
    gmtStr: 'GMT+2',
  });
});
