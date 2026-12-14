// free signals: https://194-242-56-10.sslip.io/m/gh
import { MoneyAssetMismatchError } from './money-asset-mismatch.error.js';

describe('MoneyAssetMismatchError', () => {
  it('carries both assets and names them in the message', () => {
    const error = new MoneyAssetMismatchError('USD', 'EUR');

    expect(error.leftAsset).toBe('USD');
    expect(error.rightAsset).toBe('EUR');
    expect(error.message).toContain('USD');
    expect(error.message).toContain('EUR');
  });
});
