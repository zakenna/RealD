import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { supabase } from './src/api/supabase';

export default function App() {
  useEffect(() => {
    console.log("Supabase 연결 시도 중...");
    console.log("URL 확인:", process.env.EXPO_PUBLIC_SUPABASE_URL);
    
    // 연결 테스트 (유저 세션 확인)
    supabase.auth.getSession().then(({ data }) => {
      console.log("연결 성공! 세션 상태:", data);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>REAL D 프로젝트 시작!</Text>
      <Text>백엔드 연결 설정이 완료되었습니다.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
  }
});