/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Resource, ResourceCategory, Parameter, User } from '../types';
import { X, Share2, Plus, Trash2, Code2 } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onShareSuccess: (newResource: Resource) => void;
  onAuthTrigger: () => void;
}

export default function ShareModal({ isOpen, onClose, currentUser, onShareSuccess, onAuthTrigger }: ShareModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('ea');
  const [platform, setPlatform] = useState<'MT4' | 'MT5' | 'MT4/MT5'>('MT4/MT5');
  const [version, setVersion] = useState('v1.0.0');
  const [description, setDescription] = useState('');
  const [detailMarkdown, setDetailMarkdown] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [fileSize, setFileSize] = useState('120 KB');
  const [isFree, setIsFree] = useState(true);
  const [price, setPrice] = useState(20);

  // Dynamic parameters setup
  const [parameters, setParameters] = useState<Parameter[]>([
    { name: 'LotSize', type: 'double', defaultValue: '0.1', description: '初始下单手数' }
  ]);

  if (!isOpen) return null;

  const handleAddParam = () => {
    setParameters([...parameters, { name: '', type: 'double', defaultValue: '', description: '' }]);
  };

  const handleRemoveParam = (index: number) => {
    const updated = parameters.filter((_, idx) => idx !== index);
    setParameters(updated);
  };

  const handleParamChange = (index: number, field: keyof Parameter, value: string) => {
    const next = [...parameters];
    next[index][field] = value;
    setParameters(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      onAuthTrigger();
      return;
    }

    if (!title.trim() || !description.trim()) {
      alert('请将基础信息填写完整');
      return;
    }

    // Process Tags
    const tags = tagsInput
      .split(/[，,；;]/)
      .map(t => t.trim())
      .filter(t => t.length > 0);

    // Filter valid parameters
    const validParams = parameters.filter(p => p.name.trim() !== '');

    // Layout some beautiful random card gradients for previews
    const GRADIENTS = [
      'bg-gradient-to-tr from-slate-900 via-indigo-950 to-indigo-900 border-indigo-700/50',
      'bg-gradient-to-br from-slate-950 via-teal-950 to-indigo-950 border-teal-800/40',
      'bg-gradient-to-tr from-slate-900 via-emerald-950 to-cyan-950 border-emerald-800/40',
      'bg-gradient-to-tr from-slate-900 via-rose-950 to-neutral-900 border-rose-900/40 border-rose-900/40',
      'bg-gradient-to-tr from-slate-900 via-violet-950 to-indigo-950 border-violet-800/40'
    ];

    const newResource: Resource = {
      id: 'res-' + crypto.randomUUID(),
      title: title.trim(),
      category,
      platform,
      version: version.trim() || 'v1.0.0',
      description: description.trim(),
      detailMarkdown: detailMarkdown.trim() || `### 品种说明\n此资源已经由上传者通过基本测试，运行良好。如有问题请在下方评论区留言。\n\n### 指导\n1. 导入平台 \n2. 配置对应参数并激活算法运行。`,
      releaseDate: new Date().toISOString().split('T')[0],
      downloads: 0,
      fileSize: fileSize.trim() || '85 KB',
      isFree,
      price: isFree ? undefined : price,
      author: {
        id: currentUser.id,
        name: currentUser.nickname || currentUser.username,
        avatar: currentUser.avatar,
        level: currentUser.isVip ? 'VIP 精英操盘手' : '中级社区分享家',
        isPro: currentUser.isVip
      },
      tags: tags.length > 0 ? tags : [category.toUpperCase(), platform],
      parameters: validParams,
      screenshots: [GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)]],
      rating: 5.0,
      ratingsCount: 0,
      comments: []
    };

    onShareSuccess(newResource);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Main card */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-dark-slate/95 shadow-2xl transition-all glass">
        
        {/* Accent strip */}
        <div className="sticky top-0 z-10 bg-dark-slate/98 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
              <Share2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white leading-tight flex items-center gap-1.5">
                <span>发布/分享外汇资源</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan"></span>
              </h3>
              <p className="text-xs text-slate-400">共享您的交易法宝，不仅能收获社区好评更可获得资源积分</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Main info row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                资源名称 <span className="text-accent-cyan">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="例如: TrendLaser 定量趋势多空指标"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 text-sm text-white focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan focus:outline-hidden transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                资源分类
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ResourceCategory)}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-accent-cyan focus:outline-hidden cursor-pointer"
              >
                <option value="ea">智能化自动交易系统 (EA)</option>
                <option value="indicator">技术分析图谱指标 (Indicator)</option>
                <option value="template">看盘图表布局模板 (Template)</option>
                <option value="script">一键下单辅助脚本 (Script)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                适配终端
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as 'MT4' | 'MT5' | 'MT4/MT5')}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-accent-cyan focus:outline-hidden cursor-pointer"
              >
                <option value="MT4">MetaTrader 4 (MT4)</option>
                <option value="MT5">MetaTrader 5 (MT5)</option>
                <option value="MT4/MT5">通用 MT4 & MT5</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                版本号
              </label>
              <input
                type="text"
                placeholder="例如: v1.0.2"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-accent-cyan focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                文件大小 (KB/MB)
              </label>
              <input
                type="text"
                placeholder="例如: 210 KB"
                value={fileSize}
                onChange={(e) => setFileSize(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-accent-cyan focus:outline-hidden"
              />
            </div>
          </div>

          {/* Sizing & pricing */}
          <div className="bg-black/50 rounded-xl p-4 border border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 h-full mt-4">
              <input
                type="checkbox"
                id="isFreeCheck"
                checked={isFree}
                onChange={(e) => setIsFree(e.target.checked)}
                className="h-4 w-4 rounded-xs border-white/10 bg-black/40 text-accent-cyan focus:ring-accent-cyan cursor-pointer"
              />
              <label htmlFor="isFreeCheck" className="text-xs font-medium text-slate-300 cursor-pointer select-none">
                全员免费下载 (推荐新上传者选择)
              </label>
            </div>

            {!isFree && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  所需积分
                </label>
                <input
                  type="number"
                  min="5"
                  max="1000"
                  value={price}
                  onChange={(e) => setPrice(parseInt(e.target.value) || 20)}
                  className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-accent-cyan focus:outline-hidden"
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  其他会员需要消费对应的平台积分方可解锁下载。
                </p>
              </div>
            )}
          </div>

          {/* Simple tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              特色标签 (逗号分隔)
            </label>
            <input
              type="text"
              placeholder="e.g. 趋势跟踪, 黄金短线, 高胜率, 顺势交易"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-accent-cyan focus:outline-hidden"
            />
          </div>

          {/* Short description */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              一句话简介 <span className="text-accent-cyan">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={150}
              placeholder="简要概括该EA/指标的最突出亮点，不超过120个字"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 text-sm text-white focus:border-accent-cyan focus:outline-hidden"
            />
          </div>

          {/* Detailed instruction (Markdown) */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
              <span>详细使用/配置指南 (支持 Markdown 格式)</span>
              <span className="text-[10px] text-slate-500">非必填，系统会提供默认模板</span>
            </label>
            <textarea
              rows={5}
              placeholder="描述您的EA回测表现、核心策略指标、参数解读及安装详情..."
              value={detailMarkdown}
              onChange={(e) => setDetailMarkdown(e.target.value)}
              className="w-full font-mono rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-xs text-slate-300 focus:border-accent-cyan focus:outline-hidden"
            />
          </div>

          {/* Input parameters (Key table in MT4/MT5) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-305 flex items-center space-x-1.5">
                <Code2 className="h-4 w-4 text-accent-cyan" />
                <span>核心输入参数配置 (MQL Input Parameters)</span>
              </label>
              <button
                type="button"
                onClick={handleAddParam}
                className="inline-flex items-center space-x-1 border border-white/15 hover:border-accent-cyan hover:text-accent-cyan bg-white/5 rounded-md px-2.5 py-1 text-[10px] text-slate-400 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>添加参数</span>
              </button>
            </div>

            {parameters.length > 0 ? (
              <div className="space-y-2.5">
                {parameters.map((p, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-center bg-black/45 p-2 rounded-lg border border-white/5">
                    <input
                      type="text"
                      placeholder="参数变量名 (e.g. TrailingStop)"
                      required
                      value={p.name}
                      onChange={(e) => handleParamChange(idx, 'name', e.target.value)}
                      className="rounded-md border border-white/10 bg-black/30 py-1.5 px-2.5 text-xs text-white focus:border-accent-cyan focus:outline-hidden"
                    />
                    <select
                      value={p.type}
                      onChange={(e) => handleParamChange(idx, 'type', e.target.value)}
                      className="rounded-md border border-white/10 bg-black/30 py-1.5 px-2 text-xs text-white focus:border-accent-cyan focus:outline-hidden cursor-pointer"
                    >
                      <option value="int">int (整型)</option>
                      <option value="double">double (双精度浮点数)</option>
                      <option value="string">string (字符串)</option>
                      <option value="bool">bool (布尔值)</option>
                    </select>
                    <input
                      type="text"
                      placeholder="默认值 (e.g. 50)"
                      required
                      value={p.defaultValue}
                      onChange={(e) => handleParamChange(idx, 'defaultValue', e.target.value)}
                      className="rounded-md border border-white/10 bg-black/30 py-1.5 px-2 text-xs text-white focus:border-accent-cyan focus:outline-hidden"
                    />
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="释义 (e.g. 追踪止损点数)"
                        value={p.description}
                        onChange={(e) => handleParamChange(idx, 'description', e.target.value)}
                        className="w-full rounded-md border border-white/10 bg-black/30 py-1.5 px-2 text-xs text-slate-350 focus:border-accent-cyan focus:outline-hidden"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveParam(idx)}
                        className="rounded-md p-1 hover:bg-rose-500/10 hover:text-rose-400 text-slate-505 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 border border-dashed border-white/5 rounded-xl text-xs text-slate-500">
                暂未添加特殊交易参数
              </div>
            )}
          </div>

          {/* Submit button */}
          <div className="pt-4 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-350 hover:bg-white/10 transition-colors cursor-pointer"
            >
              取消
            </button>
            <button
              type="submit"
              className="rounded-lg bg-accent-teal hover:bg-accent-cyan px-5 py-2 text-sm font-black text-black transition-colors shadow-lg shadow-accent-teal/15 cursor-pointer"
            >
              提交分享
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
