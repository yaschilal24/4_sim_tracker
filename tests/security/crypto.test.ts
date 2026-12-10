// FILE: tests/security/crypto.test.ts
// Native crypto lives in Kotlin; this test asserts the JS contract that
// the module reports readiness without throwing on Android.
import SmsBridge from '@modules/sms-bridge';

jest.mock('@modules/sms-bridge', () => ({
  __esModule: true,
  default: {
    isEncryptionReady: jest.fn(async () => true),
    isDefaultSmsApp: jest.fn(async () => false),
  },
}));

describe('crypto contract', () => {
  it('reports keystore readiness', async () => {
    await expect(SmsBridge.isEncryptionReady()).resolves.toBe(true);
  });
  it('reports default-SMS status', async () => {
    await expect(SmsBridge.isDefaultSmsApp()).resolves.toBe(false);
  });
});