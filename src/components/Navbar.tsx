/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User } from '../types';
import { 
  TrendingUp, Coins, LogIn, LogOut, Share2, 
  User as UserIcon, ShieldCheck, Sparkles, RefreshCw 
} from 'lucide-react';

interface NavbarProps {
  currentUser: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onShareClick: () => void;
}

export default function Navbar({ currentUser, onLoginClick, onLogoutClick, onShareClick }: NavbarProps) {
  
  const handleResetPoints = () => {
    if (currentUser) {
      // Create event or immediate notification of credits update
      alert('已成功为您赠送 150 交易分享积分！祝您开发回测顺利。');
      window.dispatchEvent(new CustomEvent('update-user-points', { detail: 150 }));
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 glass">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Brand Logo Section */}
          <div className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 shadow-[0_0_15px_rgba(102,252,241,0.15)]">
              <TrendingUp className="h-5.5 w-5.5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-md sm:text-lg font-bold tracking-tight text-white flex items-center leading-tight gap-1">
                <span className="text-accent-cyan font-black">FX</span><span>HUB</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan"></span>
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase block">
                Forex Resources
              </span>
            </div>
          </div>

          {/* Quick Metrics (Visual Vibe) */}
          <div className="hidden lg:flex items-center space-x-6 text-xs text-slate-400">
            <div className="flex items-center space-x-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 glass">
              <span className="h-2 w-2 rounded-full bg-accent-cyan animate-pulse shadow-[0_0_8px_#66FCF1]" />
              <span className="font-mono text-accent-cyan font-bold">14,290+</span>
              <span>次累计下载量</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 glass">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-cyan" />
              <span>全栈策略免责测试通过率</span>
              <span className="font-mono text-accent-cyan font-bold">100%</span>
            </div>
          </div>

          {/* User Section / Action triggers */}
          <div className="flex items-center space-x-3.5">
            {/* Share Asset CTA */}
            <button
              onClick={onShareClick}
              className="inline-flex items-center space-x-1.5 rounded-lg bg-accent-teal hover:bg-accent-cyan text-black hover:scale-[1.02] px-4 py-2 text-xs font-black transition-all shadow-md shadow-accent-teal/10 cursor-pointer"
            >
              <Share2 className="h-4 w-4 stroke-[2.5]" />
              <span className="hidden sm:inline">发布/共享资源</span>
            </button>

            {/* User segment status */}
            {currentUser ? (
              <div className="flex items-center space-x-3 bg-white/5 p-1.5 pl-3 rounded-lg border border-white/10 glass">
                <div className="text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <span className="text-[11px] font-bold text-white block truncate max-w-[90px]">
                      {currentUser.nickname}
                    </span>
                    {currentUser.isVip && (
                      <span className="text-[8px] px-1 bg-accent-cyan text-black rounded-xs font-black tracking-wide uppercase">
                        VIP
                      </span>
                    )}
                  </div>
                  
                  {/* Points display + Quick Addition action button */}
                  <div className="flex items-center justify-end space-x-1.5 mt-0.5">
                    <Coins className="h-3 w-3 text-accent-cyan" />
                    <span className="text-[10px] font-mono text-accent-cyan font-bold">
                      {currentUser.points} 积分
                    </span>
                    <button 
                      onClick={handleResetPoints}
                      title="重置或充值试用积分"
                      className="text-slate-405 hover:text-accent-cyan transition-colors p-0.5"
                    >
                      <RefreshCw className="h-2.5 w-2.5 animate-hover:spin" />
                    </button>
                  </div>
                </div>

                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.nickname} 
                  className="h-8 w-8 rounded-full object-cover border border-white/10"
                />

                <button 
                  onClick={onLogoutClick}
                  title="登出社区"
                  className="p-1 rounded-sm text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="inline-flex items-center space-x-1.5 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 px-3.5 py-2 text-xs font-bold text-white border border-white/10 transition-all font-mono glass"
              >
                <LogIn className="h-4 w-4 text-accent-cyan" />
                <span>会员登录</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
