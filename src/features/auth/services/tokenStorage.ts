import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import type { AuthSession } from '../types';

const SESSION_KEY = 'sololife.auth.session';

async function saveSecureValue(value: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(SESSION_KEY, value);
  } catch {
    await AsyncStorage.setItem(SESSION_KEY, value);
  }
}

async function readSecureValue(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(SESSION_KEY);
  } catch {
    return await AsyncStorage.getItem(SESSION_KEY);
  }
}

async function clearSecureValue(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  } catch {
    await AsyncStorage.removeItem(SESSION_KEY);
  }
}

export async function saveSession(session: AuthSession): Promise<void> {
  await saveSecureValue(JSON.stringify(session));
}

export async function loadSession(): Promise<AuthSession | null> {
  const raw = await readSecureValue();
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    await clearSecureValue();
    return null;
  }
}

export async function clearSession(): Promise<void> {
  await clearSecureValue();
}
