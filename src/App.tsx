/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Resource, User, Comment, ResourceCategory, PlatformFilter, SortKey } from './types';
import { INITIAL_RESOURCES, INITIAL_USER } from './data';
import Navbar from './components/Navbar';
import ResourceCard from './components/ResourceCard';
import ResourceDetail from './components/ResourceDetail';
import LoginModal from './components/LoginModal';
import ShareModal from './components/ShareModal';
import {
  Search, Sparkles, Download, TrendingUp, AlertCircle,
  ShieldCheck, Users, UploadCloud, Gauge, Activity
} from 'lucide-react';

const platformOptions: { value: PlatformFilter; label: string }[] = [
  { value: 'all', label: '全部平台' },
  { value: 'MT4', label: '支持 MT4' },
  { value: 'MT5', label: '支持 MT5' },
  { value: 'MT4/MT5', label: '双适配 MT4/MT5' },
];

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'downloads', label: '最多下载' },
  { value: 'rating', label: '评分星级' },
  { value: 'releaseDate', label: '最新发布' },
];

export default function App() {
  const [resources, setResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem('forex_resources');
    return saved ? JSON.parse(saved) : INITIAL_RESOURCES;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('forex_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'all'>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformFilter>('all');
  const [sortBy, setSortBy] = useState<SortKey>('downloads');

  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('forex_resources', JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem('forex_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    const handlePointsUpdate = (e: Event) => {
      const addedPoints = (e as CustomEvent).detail || 0;
      if (currentUser) {
        setCurrentUser({
          ...currentUser,
          points: currentUser.points + addedPoints
        });
      }
    };
    window.addEventListener('update-user-points', handlePointsUpdate);
    return () => window.removeEventListener('update-user-points', handlePointsUpdate);
  }, [currentUser]);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsLoginOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('forex_current_user');
    alert('已成功退出账号');
  };

  const handleAddNewResource = (newRes: Resource) => {
    setResources([newRes, ...resources]);
    alert(`恭喜！资源 "${newRes.title}" 发布共享成功！`);
  };

  const handleAddComment = (resourceId: string, newComment: Comment) => {
    const nextResources = resources.map(res => {
      if (res.id === resourceId) {
        const nextComments = [newComment, ...res.comments];
        
        const ratingsOnly = nextComments.map(c => c.rating).filter((r): r is number => typeof r === 'number');
        const nextRatingCount = ratingsOnly.length;
        const nextRatingAverage = nextRatingCount > 0 
          ? parseFloat((ratingsOnly.reduce((sum, current) => sum + current, 0) / nextRatingCount).toFixed(1))
          : res.rating;
        
        return {
          ...res,
          comments: nextComments,
          rating: nextRatingAverage,
          ratingsCount: nextRatingCount
        };
      }
      return res;
    });

    setResources(nextResources);

    // Also update current active selected resource view so detail modal updates
    if (selectedResource && selectedResource.id === resourceId) {
      const nextComments = [newComment, ...selectedResource.comments];
      const ratingsOnly = nextComments.map(c => c.rating).filter((r): r is number => typeof r === 'number');
      const nextRatingCount = ratingsOnly.length;
      const nextRatingAverage = nextRatingCount > 0 
        ? parseFloat((ratingsOnly.reduce((sum, current) => sum + current, 0) / nextRatingCount).toFixed(1))
        : selectedResource.rating;

      setSelectedResource({
        ...selectedResource,
        comments: nextComments,
        rating: nextRatingAverage,
        ratingsCount: nextRatingCount
      });
    }
  };

  const handleDownloadDeduction = (resourceId: string, costPoints?: number) => {
    setResources(prev => prev.map(res => {
      if (res.id === resourceId) {
        return { ...res, downloads: res.downloads + 1 };
      }
      return res;
    }));

    if (costPoints && currentUser) {
      setCurrentUser({
        ...currentUser,
        points: Math.max(0, currentUser.points - costPoints)
      });
    }

    if (selectedResource && selectedResource.id === resourceId) {
      setSelectedResource({
        ...selectedResource,
        downloads: selectedResource.downloads + 1
      });
    }
  };

  const processedResources = resources.filter(res => {
    if (selectedCategory !== 'all' && res.category !== selectedCategory) return false;

    if (selectedPlatform !== 'all') {
      if (selectedPlatform === 'MT4' && !res.platform.includes('MT4')) return false;
      if (selectedPlatform === 'MT5' && !res.platform.includes('MT5')) return false;
      if (selectedPlatform === 'MT4/MT5' && res.platform !== 'MT4/MT5') return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = res.title.toLowerCase().includes(q);
      const matchDesc = res.description.toLowerCase().includes(q);
      const matchTags = res.tags.some(t => t.toLowerCase().includes(q));
      return matchTitle || matchDesc || matchTags;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'downloads') return b.downloads - a.downloads;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'releaseDate') return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
    return 0;
  });

  const totalDownloads = resources.reduce((sum, res) => sum + res.downloads, 0);
  const averageRating = resources.length > 0
    ? (resources.reduce((sum, res) => sum + res.rating, 0) / resources.length).toFixed(1)
    : '0.0';
  const latestResources = [...resources]
    .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-dark-slate text-slate-100 flex flex-col font-sans">
      
      <Navbar 
        currentUser={currentUser}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogoutClick={handleLogout}
        onShareClick={() => {
          if (!currentUser) {
            setIsLoginOpen(true);
          } else {
            setIsShareOpen(true);
          }
        }}
      />

      <div className="relative overflow-hidden bg-[#090A0E]/30 border-b border-white/5 py-16 sm:py-20">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-accent-cyan/25 to-[#4f46e5]/10 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72rem]" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 px-3 py-1 text-xs text-accent-cyan">
                <Sparkles className="h-4 w-4 text-accent-cyan font-bold" />
                <span>EA · 指标 · 模板 · 脚本资源分享社区</span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                分享外汇交易工具，沉淀<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-teal to-blue-400">
                  可回测、可交流、可下载的资源库
                </span>
              </h1>
              
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                面向 MT4/MT5 交易员的资源分享网站，集中展示智能 EA、趋势指标、看盘模板和辅助脚本。每个资源都附带参数说明、安装指南、社区评分与下载入口，便于新手快速上手，也方便作者发布自己的交易工具。
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
                {[
                  { label: '公开资源', value: resources.length, icon: UploadCloud },
                  { label: '累计下载', value: totalDownloads.toLocaleString(), icon: Download },
                  { label: '平均评分', value: averageRating, icon: Gauge },
                  { label: '会员互动', value: '评论/评分', icon: Users },
                ].map((item) => (
                  <div key={item.label} className="glass rounded-xl p-3 border border-white/10">
                    <item.icon className="h-4 w-4 text-accent-cyan mb-2" />
                    <div className="text-lg font-black text-white font-mono">{item.value}</div>
                    <div className="text-[10px] text-slate-500">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="max-w-md">
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-slate-500">
                    <Search className="h-5 w-5" />
                  </span>
                  <input
                    type="text"
                    placeholder="搜索 EA / 指标 / 模板... 例：黄金、网格、趋势"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 py-3.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 focus:border-accent-cyan focus:outline-hidden ring-1 ring-white/5 focus:ring-accent-cyan/15 hover:border-white/15 shadow-inner transition-all"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 text-xs font-semibold text-slate-500 hover:text-accent-cyan cursor-pointer"
                    >
                      清空
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-black/20 p-6 rounded-2xl border border-white/10 space-y-5 glass shadow-xl shadow-black/30">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1.5 border-b border-white/5 pb-3">
                <TrendingUp className="h-4 w-4 text-accent-cyan" />
                <span>本周热门资源榜</span>
              </h3>

              <div className="space-y-3.5">
                {resources
                  .slice()
                  .sort((a, b) => b.downloads - a.downloads)
                  .slice(0, 3)
                  .map((res, index) => (
                  <div 
                    key={res.id}
                    onClick={() => setSelectedResource(res)}
                    className="group flex items-start space-x-3.5 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span className="h-7 w-7 rounded-md flex items-center justify-center font-mono font-black text-xs bg-black/40 border border-white/10 text-slate-400 group-hover:text-accent-cyan group-hover:border-accent-cyan/30 transition-all">
                      0{index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-white block truncate group-hover:text-accent-cyan transition-colors">{res.title}</span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wide font-mono block mt-0.5">
                        {res.category.toUpperCase()} • {res.platform}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-accent-cyan whitespace-nowrap">
                      {res.downloads}次下载
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs text-amber-100/90 leading-relaxed">
                <div className="flex items-center gap-2 font-bold text-amber-200 mb-1">
                  <ShieldCheck className="h-4 w-4" />
                  风险提示
                </div>
                外汇及差价合约交易存在高风险。本站资源仅用于学习、回测与技术交流，不构成投资建议；任何 EA 或指标实盘前请先在模拟账户充分验证。
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 flex-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 border-b border-white/5 pb-6 mb-8 gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: '全部资源' },
              { id: 'ea', label: 'EA 自动交易' },
              { id: 'indicator', label: '指标工具' },
              { id: 'template', label: '模板套装' },
              { id: 'script', label: '脚本插件' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as ResourceCategory | 'all')}
                className={`rounded-lg px-4 py-2 text-xs font-bold border transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-accent-teal border-accent-teal text-black shadow-lg shadow-accent-cyan/15 hover:bg-accent-cyan'
                    : 'border-white/10 bg-black/20 text-slate-400 hover:text-white hover:border-accent-cyan/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-xs">
            <div className="flex items-center space-x-2">
              <span className="text-slate-500">平台:</span>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value as PlatformFilter)}
                className="rounded-md border border-white/10 bg-black/30 text-slate-300 py-1.5 px-3 focus:outline-hidden focus:border-accent-cyan"
              >
                {platformOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-slate-500">排序:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="rounded-md border border-white/10 bg-black/30 text-slate-300 py-1.5 px-3 focus:outline-hidden focus:border-accent-cyan"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <section className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {latestResources.map((res) => (
            <button
              key={res.id}
              onClick={() => setSelectedResource(res)}
              className="group text-left rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-accent-cyan/40 hover:bg-accent-cyan/[0.04] transition-all"
            >
              <div className="flex items-center gap-2 text-[10px] text-accent-cyan font-mono mb-2">
                <Activity className="h-3.5 w-3.5" />
                <span>最新发布 · {res.releaseDate}</span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-accent-cyan truncate">{res.title}</h3>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">{res.description}</p>
            </button>
          ))}
        </section>

        {processedResources.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processedResources.map((res) => (
              <ResourceCard 
                key={res.id}
                resource={res}
                onClick={() => setSelectedResource(res)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-white/5 rounded-2xl bg-black/20 p-8">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan">
              <AlertCircle className="h-6 w-6 text-accent-cyan" />
            </div>
            <h3 className="text-sm font-bold text-white">未找到匹配的交易资源</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
              当前筛选条件下暂无资源。请调整关键词/分类，或点击右上角「发布/共享资源」提交您的 EA、指标或模板。
            </p>
          </div>
        )}
      </main>

      <footer className="mt-auto border-t border-white/5 bg-black/20 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 space-y-3">
          <p>© 2026 FX HUB 外汇资源分享网. 专注 EA、指标、模板与脚本的交流下载社区.</p>
          <div className="flex justify-center space-x-4">
            <span className="hover:text-slate-300 cursor-pointer transition-colors">服务协议</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">MQL安全规范</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">风险免责声明</span>
          </div>
        </div>
      </footer>

      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {selectedResource && (
        <ResourceDetail 
          resource={selectedResource}
          isOpen={true}
          onClose={() => setSelectedResource(null)}
          currentUser={currentUser}
          onAddComment={handleAddComment}
          onIncrementDownload={handleDownloadDeduction}
          onTriggerAuth={() => setIsLoginOpen(true)}
        />
      )}

      <ShareModal 
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        currentUser={currentUser}
        onShareSuccess={handleAddNewResource}
        onAuthTrigger={() => setIsLoginOpen(true)}
      />

    </div>
  );
}
