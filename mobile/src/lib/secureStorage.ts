import 'react-native-get-random-values';

import AsyncStorage from '@react-native-async-storage/async-storage';
import aesjs from 'aes-js';
import * as SecureStore from 'expo-secure-store';

// SecureStore only fits small values: it keeps the key and AsyncStorage the encrypted data.
const KEY_OPTIONS = { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY };

function createCipher(key: Uint8Array) {
  return new aesjs.ModeOfOperation.ctr(key, new aesjs.Counter(1));
}

export const secureStorage = {
  async getItem(name: string) {
    const encrypted = await AsyncStorage.getItem(name);
    const key = encrypted && (await SecureStore.getItemAsync(name, KEY_OPTIONS));
    if (!encrypted || !key) {
      return null;
    }
    const bytes = createCipher(aesjs.utils.hex.toBytes(key)).decrypt(
      aesjs.utils.hex.toBytes(encrypted),
    );
    return aesjs.utils.utf8.fromBytes(bytes);
  },

  async setItem(name: string, value: string) {
    // CTR mode is only safe if a key is never reused, so every write creates a new one.
    const key = crypto.getRandomValues(new Uint8Array(32));
    const encrypted = createCipher(key).encrypt(aesjs.utils.utf8.toBytes(value));
    await SecureStore.setItemAsync(name, aesjs.utils.hex.fromBytes(key), KEY_OPTIONS);
    await AsyncStorage.setItem(name, aesjs.utils.hex.fromBytes(encrypted));
  },

  async removeItem(name: string) {
    await AsyncStorage.removeItem(name);
    await SecureStore.deleteItemAsync(name, KEY_OPTIONS);
  },
};
