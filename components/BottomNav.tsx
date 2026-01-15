'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { icon: '🏠', label: '首页', path: '/home' },
  { icon: '🔮', label: '排盘', path: '/paipan' },
  { icon: '🎴', label: '卜卦', path: '/divination' },
  { icon: '📚', label: '发现', path: '/discover' },
  { icon: '👤', label: '我的', path: '/mine' },
];

export default function BottomNav() {
  const pathname = usePathname();
  
  // 管理员页面、登录注册页面不显示底部导航
  if (pathname?.startsWith('/admin') || pathname === '/login' || pathname === '/register') {
    return null;
  }

  const isActive = (path: string) => {
    if (path === '/home') return pathname === '/home' || pathname === '/';
    return pathname?.startsWith(path);
  };

  return (
    <motion.nav
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed bottom-0 left-0 right-0 z-40 safe-area-bottom"
    >
      <div className="glass-dark border-t border-white/5">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-around py-1">
            {navItems.map((item) => {
              const active = isActive(item.path);
              
              return (
                <Link key={item.path} href={item.path} className="flex-1">
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className="relative flex flex-col items-center gap-0.5 py-2"
                  >
                    {/* 图标 */}
                    <motion.span 
                      className={`text-xl ${active ? '' : 'opacity-50'}`}
                      animate={{ scale: active ? 1.1 : 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.icon}
                    </motion.span>
                    
                    {/* 标签 */}
                    <span className={`text-[10px] font-medium ${
                      active ? 'text-gold-400' : 'text-gray-500'
                    }`}>
                      {item.label}
                    </span>
                    
                    {/* 底部指示器 */}
                    {active && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-0.5 w-6 h-0.5 bg-gold-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
