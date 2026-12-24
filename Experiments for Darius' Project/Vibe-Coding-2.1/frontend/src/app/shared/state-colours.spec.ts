import { STATE_COLOURS } from './state-colours';

describe('state colours', () => {
  it('gives each of the seven states its own colour', () => {
    const colours = Object.values(STATE_COLOURS);

    expect(colours.length).toBe(7);
    expect(new Set(colours.map(colour => colour.toLowerCase())).size).toBe(7);
  });
});
