import * as path from 'path';
import { loadDataFile, loadDataFileSync } from './dataLoader';

const fixtures = path.join(__dirname, '__fixtures__');

describe('dataLoader TOML parsing', () => {
  const expected = {
    title: 'fixture',
    server: { port: 8023, tags: ['a', 'b'] },
    rooms: [
      { id: 'start', exits: 2 },
      { id: 'hall', exits: 1 },
    ],
  };

  it('parses tables, arrays and arrays of tables asynchronously', async () => {
    await expect(loadDataFile(path.join(fixtures, 'sample.toml'))).resolves.toEqual(expected);
  });

  it('parses the same document synchronously', () => {
    expect(loadDataFileSync(path.join(fixtures, 'sample.toml'))).toEqual(expected);
  });

  it('reports the file path when the document is invalid', () => {
    expect(() => loadDataFileSync(path.join(fixtures, 'invalid.toml'))).toThrow(
      /Failed to parse TOML file.*invalid\.toml/s
    );
  });
});
