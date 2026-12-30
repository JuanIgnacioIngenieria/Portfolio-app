import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

import { secureStorage } from '@/lib/secureStorage';

const mockKeys = new Map<string, string>();

jest.mock('react-native-get-random-values', () => ({}));
jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-secure-store', () => ({
  deleteItemAsync: jest.fn(async (name: string) => void mockKeys.delete(name)),
  getItemAsync: jest.fn(async (name: string) => mockKeys.get(name) ?? null),
  setItemAsync: jest.fn(async (name: string, value: string) => void mockKeys.set(name, value)),
}));

const session = JSON.stringify({ access_token: 'secret-token', name: 'Ana Pérez' });

describe('secureStorage', () => {
  it('stores the value encrypted and reads it back', async () => {
    await secureStorage.setItem('session', session);

    expect(await AsyncStorage.getItem('session')).toMatch(/^[0-9a-f]+$/);
    expect(await secureStorage.getItem('session')).toBe(session);
  });

  it('uses a new key for every write', async () => {
    await secureStorage.setItem('session', session);
    const first = await AsyncStorage.getItem('session');
    await secureStorage.setItem('session', session);
    expect(await AsyncStorage.getItem('session')).not.toBe(first);
  });

  it('returns null without the key and deletes both parts', async () => {
    await secureStorage.setItem('session', session);
    mockKeys.clear();
    expect(await secureStorage.getItem('session')).toBeNull();

    await secureStorage.removeItem('session');
    expect(await AsyncStorage.getItem('session')).toBeNull();
    expect(SecureStore.deleteItemAsync).toHaveBeenCalled();
  });
});
