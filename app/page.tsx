'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  
  // 自动跳转到首页
  useEffect(() => {
    router.push('/home');
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-purple-300">跳转中...</div>
    </main>
  );
}
