/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Resource } from '../types';
import { Star, Download, ShieldCheck, Award } from 'lucide-react';

interface ResourceCardProps {
  key?: string;
  resource: Resource;
  onClick: () => void;
}

export default function ResourceCard({ resource, onClick }: ResourceCardProps) {
  // Map category to localized badge name and styling
  const getCategoryDetails = (cat: string) => {
    switch (cat) {
      case 'ea':
        return {
          title: '智能自动EA',
          bg: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',
          dot: 'bg-accent-cyan'
        };
      case 'indicator':
        return {
          title: '趋势指标',
          bg: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
          dot: 'bg-indigo-400'
        };
      case 'template':
        return {
          title: '精美模板',
          bg: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
          dot: 'bg-purple-400'
        };
      case 'script':
        return {
          title: '实用脚本',
          bg: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
          dot: 'bg-amber-400'
        };
      default:
        return {
          title: '其他资源',
          bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
          dot: 'bg-slate-400'
        };
    }
  };

  const catDetails = getCategoryDetails(resource.category);

  // Pick first screenshot / background gradient - adjust with deep high tech colors
  const screenshotBg = resource.screenshots[0] || 'bg-gradient-to-tr from-slate-950 via-teal-950/40 to-slate-900';

  return (
    <div 
      onClick={onClick}
      className="group relative flex flex-col overflow-hidden rounded-2xl p-3.5 resource-card-dark glass-card cursor-pointer"
    >
      {/* Decorative Technical Visual Area */}
      <div className={`relative h-28 w-full rounded-xl overflow-hidden border border-white/5 ${screenshotBg} flex flex-col justify-between p-3.5 transition-all group-hover:brightness-110`}>
        {/* Absolute fine grid lines overlay for financial look */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
        
        {/* Top Header stats */}
        <div className="z-10 flex items-start justify-between">
          <span className={`inline-flex items-center space-x-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${catDetails.bg}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${catDetails.dot}`} />
            <span>{catDetails.title}</span>
          </span>
          <span className="text-[10px] font-mono font-medium text-slate-400 bg-black/60 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-white/5">
            {resource.platform}
          </span>
        </div>

        {/* Dynamic Graphic Visual representation */}
        <div className="z-10 flex flex-col">
          <div className="text-[10px] font-mono text-accent-cyan flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span>MQL Core: {resource.version}</span>
          </div>
          <div className="text-sm font-bold text-white tracking-tight truncate max-w-full">
            {resource.title}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-3.5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed h-[36px]">
            {resource.description}
          </p>

          {/* Tag row */}
          <div className="flex flex-wrap gap-1 mt-2.5">
            {resource.tags.slice(0, 3).map((tag, idx) => (
              <span 
                key={idx} 
                className="inline-block text-[10px] font-medium text-slate-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/5"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer Divider */}
        <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between">
          {/* Author info */}
          <div className="flex items-center space-x-2">
            <img 
              src={resource.author.avatar} 
              alt={resource.author.name} 
              className="h-6 w-6 rounded-full object-cover border border-white/10"
            />
            <div className="flex flex-col text-[10px]">
              <span className="font-semibold text-slate-300 flex items-center space-x-0.5">
                <span>{resource.author.name}</span>
                {resource.author.isPro && <Award className="h-3 w-3 text-accent-cyan stroke-[2.5]" />}
              </span>
              <span className="text-slate-500 truncate max-w-[70px]">{resource.author.level}</span>
            </div>
          </div>

          {/* Rating and Downloads */}
          <div className="flex items-center space-x-3 text-[11px] font-medium">
            <span className="flex items-center space-x-0.5 text-amber-500 font-mono">
              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              <span>{resource.rating.toFixed(1)}</span>
            </span>
            <span className="flex items-center space-x-0.5 text-slate-400 font-mono">
              <Download className="h-3.5 w-3.5 text-xs text-slate-500" />
              <span>{resource.downloads >= 1000 ? `${(resource.downloads/1000).toFixed(1)}k+` : resource.downloads}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
