/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User } from '../types';
import { X, LogIn, UserPlus, Shield, Compass, Mail, Key } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

const AVATARS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80'
];

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [isVip, setIsVip] = useState(true);
  const [errorString, setErrorString] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorString('');

    if (!username.trim()) {
      setErrorString('请输入账号名称');
      return;
    }

    if (isSignUp) {
      if (!nickname.trim()) {
        setErrorString('请输入昵称');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setErrorString('请输入有效的邮箱地址');
        return;
      }
      
      const newUser: User = {
        id: 'u-' + Date.now(),
        username: username.trim(),
        nickname: nickname.trim(),
        avatar: selectedAvatar,
        email: email.trim(),
        points: 200, // Gift 200 points for sign up
        isVip: isVip,
        joinedAt: new Date().toISOString().split('T')[0]
      };

      onLoginSuccess(newUser);
      onClose();
    } else {
      // Simulate Login
      const mockUser: User = {
        id: 'u-' + username.toLowerCase(),
        username: username.trim(),
        nickname: username.trim() === 'shenggao' ? '盛大操盘手' : username.trim() + '交易员',
        avatar: username.trim() === 'shenggao' ? AVATARS[0] : AVATARS[Math.floor(Math.random() * AVATARS.length)],
        email: username.trim() === 'shenggao' ? 'shenggao668@gmail.com' : username.trim() + '@forex.com',
        points: username.trim() === 'shenggao' ? 150 : 80,
        isVip: true,
        joinedAt: '2026-05-10'
      };

      onLoginSuccess(mockUser);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-dark-slate/95 shadow-2xl transition-all duration-300 glass">
        
        {/* Decorative Top Accent */}
        <div className="h-1 bg-gradient-to-r from-accent-cyan via-accent-teal to-blue-600" />

        <div className="p-6 sm:p-8">
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Logo and Header */}
          <div className="text-center mb-6">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/25 shadow-[0_0_15px_rgba(102,252,241,0.08)]">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              {isSignUp ? '加入 FX HUB 分享社区' : '登录 FX HUB 资源社区'}
            </h3>
            <p className="mt-1.5 text-xs text-slate-400">
              {isSignUp ? '创建账号，下载精选EA与优质指标' : '即刻登录，下载海量高阶EA和脚本'}
            </p>
          </div>

          {/* Error Message */}
          {errorString && (
            <div className="mb-4 rounded-lg bg-rose-500/10 border border-rose-500/20 p-3 text-xs text-rose-400">
              {errorString}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                用户名
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Compass className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  required
                  placeholder={isSignUp ? '仅支持字母、数字' : '请输入用户名 / 邮箱'}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-hidden transition-all"
                />
              </div>
            </div>

            {isSignUp && (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    显示昵称
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="例如: 智能回测大师"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    电子邮箱
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                      <Mail className="h-4 w-4" />
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-accent-cyan focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Avatar Selection */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    选择交易员头像
                  </label>
                  <div className="flex space-x-3 mt-1">
                    {AVATARS.map((url, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setSelectedAvatar(url)}
                        className={`relative h-10 w-10 overflow-hidden rounded-full border-2 transition-all cursor-pointer ${
                          selectedAvatar === url ? 'border-accent-cyan scale-110 ring-2 ring-accent-cyan/20' : 'border-white/10 hover:border-accent-cyan/45'
                        }`}
                      >
                        <img src={url} alt={`Avatar ${i}`} className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* VIP Simulator */}
                <div className="pt-1.5">
                  <label className="flex items-start space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isVip}
                      onChange={(e) => setIsVip(e.target.checked)}
                      className="h-4 w-4 rounded-xs border-white/10 bg-black/40 text-accent-cyan focus:ring-accent-cyan focus:ring-offset-dark-slate mt-0.5"
                    />
                    <span className="text-xs text-slate-300">
                      申请开通 VIP 高级尊享会员 (获赠额外 200 免费分享积分)
                    </span>
                  </label>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                登录密码
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Key className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  placeholder="请输入密码 (任意密码均可完成演示)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-accent-cyan focus:outline-hidden"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center space-x-2 rounded-lg bg-accent-teal hover:bg-accent-cyan py-2.5 text-sm font-black text-black transition-all cursor-pointer shadow-md shadow-accent-teal/10"
            >
              {isSignUp ? <UserPlus className="h-4 w-4 stroke-[2.5]" /> : <LogIn className="h-4 w-4 stroke-[2.5]" />}
              <span>{isSignUp ? '注册并登录' : '立即登录'}</span>
            </button>
          </form>

          {/* Toggle link */}
          <div className="mt-5 text-center text-xs text-slate-400">
            {isSignUp ? (
              <span>
                已有社区账号?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setErrorString('');
                    setIsSignUp(false);
                  }}
                  className="font-bold text-accent-cyan hover:text-accent-teal hover:underline cursor-pointer"
                >
                  去登录
                </button>
              </span>
            ) : (
              <span>
                还没有账号?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setErrorString('');
                    setIsSignUp(true);
                  }}
                  className="font-bold text-accent-cyan hover:text-accent-teal hover:underline cursor-pointer"
                >
                  立即注册
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
