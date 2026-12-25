import { describe, expect, it } from 'vitest';
import isoTimeFormat from './isoTimeFormat';

describe('isoTimeFormat', () => {
  it('formats an ISO timestamp as a local time', () => {
    expect(isoTimeFormat('2025-07-24T01:00:00.000Z')).toMatch(/\d{1,2}:\d{2}\s(?:AM|PM)/);
  });
});
