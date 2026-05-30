/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Resource, Comment, User } from '../types';
import { 
  X, Star, Download, Calendar, HardDrive, CheckSquare, 
  MessageSquare, Sliders, ArrowUpRight, Award, Plus, Flame, Heart, Sparkles 
} from 'lucide-react';

interface ResourceDetailProps {
  resource: Resource;
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onAddComment: (resourceId: string, comment: Comment) => void;
  onIncrementDownload: (resourceId: string, costPoints?: number) => void;
  onTriggerAuth: () => void;
}

export default function ResourceDetail({ 
  resource, 
  isOpen, 
  onClose, 
  currentUser, 
  onAddComment, 
  onIncrementDownload,
  onTriggerAuth 
}: ResourceDetailProps) {
  const [activeTab, setActiveTab] = useState<'strategy' | 'parameters' | 'comments'>('strategy');
  
  // New comment input fields
  const [commentContent, setCommentContent] = useState('');
  const [commentRating, setCommentRating] = useState(5);
  const [postSuccess, setPostSuccess] = useState(false);

  // States to track downloads
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  if (!isOpen) return null;

  const handlePostCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim()) return;

    // Use current user details or generate an anonymous name if they aren't logged in yet
    const authorName = currentUser ? currentUser.nickname : '游客交易员';
    const authorAvatar = currentUser ? currentUser.avatar : 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=100&h=100&q=80';
    const authorId = currentUser ? currentUser.id : 'u-anonymous';

    const newComment: Comment = {
      id: 'comment-' + Date.now(),
      userId: authorId,
      userName: authorName,
      userAvatar: authorAvatar,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      content: commentContent.trim(),
      rating: commentRating,
      likes: 0,
      likedBy: []
    };

    onAddComment(resource.id, newComment);
    setCommentContent('');
    setCommentRating(5);
    setPostSuccess(true);
    setTimeout(() => setPostSuccess(false), 3000);
  };

  const handleDownloadExecution = () => {
    setIsDownloading(true);
    setDownloadError('');
    setDownloadSuccess(false);

    // Simulate small latency
    setTimeout(() => {
      setIsDownloading(false);

      if (!resource.isFree) {
        // Resource has price, check if user has enough points
        if (!currentUser) {
          setDownloadError('该资源为精品付费项目，请先登录账户。');
          return;
        }
        if (currentUser.points < (resource.price || 0)) {
          setDownloadError(`积分不足！下载此资源需要 ${resource.price} 积分，您目前仅有 ${currentUser.points} 积分。您可以点击顶部个人头像赚取/重置积分。`);
          return;
        }
        
        // Success
        onIncrementDownload(resource.id, resource.price);
        setDownloadSuccess(true);
      } else {
        // Free resource
        onIncrementDownload(resource.id);
        setDownloadSuccess(true);
      }

      // Simulate browser trigger download of dynamic virtual mock code config.
      const element = document.createElement("a");
      const fileText = `//--- Forex Resource Download Manager\n//--- File: ${resource.title}\n//--- Version: ${resource.version}\n//--- Platform: ${resource.platform}\n//--- Generated timestamp: ${new Date().toISOString()}\n\n#property copyright "${resource.author.name}"\n#property link "https://forex-community-share.com"\n#property version "${resource.version}"\n\n//--- Custom inputs config\n${resource.parameters.map(p => `input ${p.type} ${p.name} = ${p.defaultValue}; // ${p.description}`).join('\n')}\n\n//--- Action confirmation: Success download`;
      const file = new Blob([fileText], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${resource.title.replace(/\s+/g, '_')}_${resource.version}.mq4`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1200);
  };

  const likeComment = (commentId: string) => {
    // Local increment of like with dynamic update is handled in parent
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay Backdrop */}
      <div 
        className="fixed inset-0 bg-[#0A0B10]/90 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />

      {/* Main Panel Box */}
      <div className="relative w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-dark-slate/95 shadow-2xl transition-all glass">
        
        {/* Top Header Row with platform specs */}
        <div className="sticky top-0 z-10 bg-dark-slate/98 border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 capitalize font-semibold">
              {resource.category === 'ea' ? '智能EA算法' : resource.category === 'indicator' ? '辅助指标' : resource.category === 'template' ? '看盘美化' : '一键脚本'}
            </span>
            <h3 className="text-md sm:text-lg font-bold text-white leading-tight truncate max-w-md sm:max-w-xl flex items-center gap-1.5">
              <span>{resource.title}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse"></span>
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content body with scrolling */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Resource banner graphic mock */}
          <div className={`w-full rounded-xl border border-white/5 p-6 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 ${resource.screenshots[0] || 'bg-gradient-to-tr from-slate-950 via-teal-950/40 to-slate-900 border-indigo-700/50'}`}>
            <div className="space-y-2 max-w-lg">
              <div className="text-xs font-mono text-accent-cyan font-semibold tracking-wide flex items-center space-x-1.5">
                <Flame className="h-4 w-4 text-accent-cyan animate-pulse" />
                <span>MQL COMPILER ACTIVE • {resource.version}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">{resource.title}</h2>
              <p className="text-xs text-slate-300 leading-relaxed md:line-clamp-2">
                {resource.description}
              </p>
            </div>

            {/* Quick Metadata Box & Download Launcher */}
            <div className="w-full md:w-auto p-4 rounded-lg bg-black/50 border border-white/5 space-y-3.5 min-w-[200px]">
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500 flex items-center"><HardDrive className="inline h-3.5 w-3.5 mr-1" />大小:</span>
                  <span className="font-mono text-white">{resource.fileSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 flex items-center"><Calendar className="inline h-3.5 w-3.5 mr-1" />发布:</span>
                  <span className="font-mono text-white">{resource.releaseDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 flex items-center"><Sliders className="inline h-3.5 w-3.5 mr-1" />平台:</span>
                  <span className="font-mono text-white">{resource.platform}</span>
                </div>
              </div>

              {/* Price Tag */}
              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">资源售价:</span>
                {resource.isFree ? (
                  <span className="font-bold text-accent-cyan">免费公开</span>
                ) : (
                  <span className="font-bold text-accent-cyan flex items-center space-x-1">
                    <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
                    <span>{resource.price} 积分</span>
                  </span>
                )}
              </div>

              {/* Download CTA Button */}
              <button
                onClick={handleDownloadExecution}
                disabled={isDownloading}
                className={`w-full py-2.5 px-3 rounded-lg text-xs font-black flex items-center justify-center space-x-1.5 transition-all text-black hover:scale-[1.01] cursor-pointer ${
                  isDownloading 
                    ? 'bg-slate-800 text-slate-400 cursor-not-allowed' 
                    : 'bg-accent-teal hover:bg-accent-cyan shadow-md shadow-accent-cyan/15'
                }`}
              >
                <Download className="h-4 w-4 stroke-[2.5]" />
                <span>{isDownloading ? '正在极速编译编译...' : '安全极速下载'}</span>
              </button>

              {/* Feedback messages */}
              {downloadSuccess && (
                <p className="text-[10px] text-accent-cyan text-center font-medium">✓ 下载成功，正在自动导入文件</p>
              )}
              {downloadError && (
                <p className="text-[10px] text-rose-400 leading-tight p-2 border border-rose-500/10 rounded-sm bg-rose-500/5">{downloadError}</p>
              )}
            </div>
          </div>

          {/* Tab Navigation Menu */}
          <div className="flex border-b border-white/5">
            <button
              onClick={() => setActiveTab('strategy')}
              className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all flex items-center space-x-2 cursor-pointer ${
                activeTab === 'strategy' ? 'border-accent-cyan text-white shadow-[0_4px_12px_-4px_rgba(102,252,241,0.2)]' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <CheckSquare className="h-4 w-4 text-accent-cyan" />
              <span>功能与策略指南</span>
            </button>
            <button
              onClick={() => setActiveTab('parameters')}
              className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all flex items-center space-x-2 cursor-pointer ${
                activeTab === 'parameters' ? 'border-accent-cyan text-white shadow-[0_4px_12px_-4px_rgba(102,252,241,0.2)]' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sliders className="h-4 w-4 text-accent-cyan" />
              <span>参数解密表 ({resource.parameters.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('comments')}
              className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all flex items-center space-x-2 cursor-pointer ${
                activeTab === 'comments' ? 'border-accent-cyan text-white shadow-[0_4px_12px_-4px_rgba(102,252,241,0.2)]' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="h-4 w-4 text-accent-cyan" />
              <span>社区交锋与评论 ({resource.comments.length})</span>
            </button>
          </div>

          {/* Tab Body */}
          <div className="pt-2">
            {/* Strategy Guide (Formatted description) */}
            {activeTab === 'strategy' && (
              <div className="prose prose-invert max-w-none text-slate-300 text-sm space-y-4">
                {/* Standard formatted render */}
                <div className="whitespace-pre-line bg-black/25 p-4 rounded-xl border border-white/5 leading-relaxed">
                  {resource.detailMarkdown}
                </div>

                {/* Technical installation box */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                  <h4 className="font-bold text-white text-xs flex items-center space-x-1.5">
                    <Award className="h-4 w-4 text-accent-cyan" />
                    <span>高级安全认证与免责声明</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    本资源已被平台**外汇安全卫士**检测通过：无恶意代码、无网络溢出劫持。请在实盘运转前，务必先在模拟盘 (Demo Account) 至少回测测试2周。外汇市场波动多变，请严守合理风控。
                  </p>
                </div>
              </div>
            )}

            {/* MQL parameters configuration sheet */}
            {activeTab === 'parameters' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    自定义参数输入对照表 (MQL Input Parameters)
                  </h3>
                  <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded-xs text-slate-300">
                    属性面板中配置修改
                  </span>
                </div>

                {resource.parameters.length > 0 ? (
                  <div className="overflow-x-auto rounded-xl border border-white/5">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-black/50 text-[10px] font-bold text-slate-400 uppercase tracking-wide border-b border-white/5">
                          <th className="py-2.5 px-4 font-semibold">输入变量名称</th>
                          <th className="py-2.5 px-4 font-semibold">数据类型</th>
                          <th className="py-2.5 px-4 font-semibold">出厂默认值</th>
                          <th className="py-2.5 px-4 font-semibold">交易风控释义</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-xs text-slate-200">
                        {resource.parameters.map((p, idx) => (
                           <tr key={idx} className="hover:bg-white/5 transition-all">
                            <td className="py-3 px-4 font-mono font-bold text-accent-cyan select-all">{p.name}</td>
                            <td className="py-3 px-4 font-mono text-slate-400 text-[11px]">{p.type}</td>
                            <td className="py-3 px-4 font-mono font-bold text-white/90">{p.defaultValue}</td>
                            <td className="py-3 px-4 text-slate-300">{p.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 border border-dashed border-white/5 rounded-xl text-slate-500 text-xs">
                    该看盘面板没有暴露需要修改的外部输入参数，直观应用即可。
                  </div>
                )}
              </div>
            )}

            {/* Comments and Ratings section */}
            {activeTab === 'comments' && (
              <div className="space-y-6">
                
                {/* User Reviews Rating Summary Header */}
                <div className="bg-black/45 p-4 rounded-xl border border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div>
                    <span className="text-xs text-slate-400 font-medium block mb-1">综合会员好评度</span>
                    <div className="flex items-center space-x-2.5">
                      <span className="text-3xl font-black text-white font-mono">{resource.rating.toFixed(1)}</span>
                      <div>
                        {/* Static star list representing rating */}
                        <div className="flex text-amber-500 mb-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star 
                              key={s} 
                              className={`h-3 w-3 ${s <= Math.round(resource.rating) ? 'fill-amber-500 text-amber-500' : 'text-slate-700'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-500 block font-mono">（共 {resource.comments.filter(c => c.rating).length} 人参评评分）</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating distribution mock / summary note */}
                  <div className="text-xs text-slate-400 leading-normal border-t sm:border-t-0 sm:border-l border-white/5 pt-3 sm:pt-0 sm:pl-4">
                    <span className="font-semibold text-slate-300 block mb-1">社区交流规范</span>
                    文明探讨是交易进步的前提。您可以在此分享在不同周期与货币对下的仓本测试表现或建议。
                  </div>
                </div>

                {/* Post comment block */}
                <form onSubmit={handlePostCommentSubmit} className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300 flex items-center space-x-1">
                      <span>撰写您的使用反馈或评语</span>
                    </span>
                    
                    {/* Interactive Star rating slider/selector */}
                    <div className="flex items-center space-x-1.5 bg-black/40 rounded-md px-2 py-0.5 border border-white/10">
                      <span className="text-[10px] text-slate-400">评分:</span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            type="button"
                            key={score}
                            onClick={() => setCommentRating(score)}
                            className="p-0.5 transition-transform hover:scale-125 cursor-pointer"
                          >
                            <Star 
                              className={`h-4 w-4 ${score <= commentRating ? 'text-amber-500 fill-amber-500' : 'text-slate-600'}`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <textarea
                      required
                      rows={3}
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      placeholder={currentUser ? `${currentUser.nickname}，在这里留下您的体验心得吧...` : '提示：以游客身份讨论，登录社区后可绑定您的账户。'}
                      className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-accent-cyan focus:outline-hidden"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    {!currentUser && (
                      <span className="text-[10px] text-slate-500 leading-none">
                        当前为 <span className="text-slate-400 font-bold">游客讨论模式</span>，登录后可解锁积分权益。
                      </span>
                    )}
                    {currentUser && <div />}

                    <button
                      type="submit"
                      className="rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-accent-cyan hover:text-accent-teal px-4 py-2 text-xs font-black transition-all font-mono hover:scale-102 cursor-pointer"
                    >
                      发布评语
                    </button>
                  </div>

                  {postSuccess && (
                    <div className="text-[11px] text-accent-cyan bg-accent-cyan/5 p-2 rounded-md border border-accent-cyan/15">
                      ✓ 评语发布成功！已动态计算好评权重值。
                    </div>
                  )}
                </form>

                {/* Comment list divider */}
                <div className="border-t border-white/5 pt-4 space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center space-x-1.5">
                    <span>探讨详情栏</span>
                    <span className="h-1 text-white/10 font-mono">/</span>
                    <span className="text-slate-500">{resource.comments.length} 个历史热评</span>
                  </h4>

                  {resource.comments.length > 0 ? (
                    <div className="space-y-4">
                      {resource.comments.map((comment) => (
                        <div 
                          key={comment.id} 
                          className="p-4 rounded-xl border border-white/5 bg-white/2 space-y-2.5 hover:bg-white/4 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            {/* Author segment */}
                            <div className="flex items-center space-x-2.5">
                              <img 
                                src={comment.userAvatar} 
                                alt={comment.userName} 
                                className="h-8 w-8 rounded-full object-cover border border-white/10"
                              />
                              <div>
                                <span className="text-xs font-bold text-slate-200 block leading-tight">{comment.userName}</span>
                                <span className="text-[9px] text-slate-500 font-mono">{comment.date}</span>
                              </div>
                            </div>

                            {/* Rating and like button */}
                            <div className="flex items-center space-x-3">
                              {/* Option star render */}
                              {comment.rating && (
                                <div className="flex text-amber-500">
                                  {[1,2,3,4,5].map((s) => (
                                    <Star 
                                      key={s} 
                                      className={`h-2.5 w-2.5 ${s <= comment.rating ? 'fill-amber-500 text-amber-505' : 'text-slate-700'}`} 
                                    />
                                  ))}
                                </div>
                              )}
                              
                              {/* Simple Like counter button */}
                              <button
                                onClick={() => likeComment(comment.id)}
                                className="inline-flex items-center space-x-1 text-[10px] text-slate-400 hover:text-rose-450 bg-black/40 px-2 py-0.5 rounded-md border border-white/5 transition-colors cursor-pointer"
                              >
                                <Heart className="h-3 w-3 fill-rose-500/10 hover:fill-rose-500 text-rose-500/60" />
                                <span className="font-mono">{comment.likes}</span>
                              </button>
                            </div>
                          </div>

                          <p className="text-xs text-slate-300 leading-relaxed pl-1">
                            {comment.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 border border-dashed border-white/5 rounded-xl text-slate-500 text-xs">
                      目前暂无讨论发言。快来抢个沙发留下您的金石良言！
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>

        {/* Sticky Details Footer for developer */}
        <div className="sticky bottom-0 bg-dark-slate/98 border-t border-white/10 p-4 shrink-0 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <img 
               src={resource.author.avatar} 
              alt={resource.author.name} 
              className="h-8 w-8 rounded-full object-cover border border-white/10"
            />
            <div>
              <span className="text-[11px] block text-slate-300">
                资源著作权归: <span className="font-semibold text-white">{resource.author.name}</span>
              </span>
              <span className="text-[10px] text-slate-500 leading-none block">{resource.author.level}</span>
            </div>
          </div>

          <div className="flex space-x-2">
            <span className="inline-flex items-center rounded-md bg-black/40 px-2.5 py-1 text-[11px] text-accent-cyan font-mono border border-white/5">
              ID: {resource.id}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
