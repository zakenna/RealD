import 'react-native-url-polyfill/auto'; // Expo 환경에서 URL 처리를 위한 폴리필
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';

// 1. 환경 변수에서 URL과 Anon Key 가져오기
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// 2. 안전한 데이터 저장소 설정 (로그인 세션 유지용)
const ExpoSecureStoreAdapter = {
  getItem: (key) => SecureStore.getItemAsync(key),
  setItem: (key, value) => SecureStore.setItemAsync(key, value),
  removeItem: (key) => SecureStore.deleteItemAsync(key),
};

// 3. Supabase 클라이언트 생성 및 내보내기
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});