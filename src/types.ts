/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  date: string;
  content: string;
  rating?: number;
  likes: number;
  likedBy: string[];
}

export interface Parameter {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export type ResourceCategory = 'ea' | 'indicator' | 'template' | 'script';
export type PlatformFilter = 'all' | Resource['platform'];
export type SortKey = 'downloads' | 'rating' | 'releaseDate';

export interface Resource {
  id: string;
  title: string;
  category: ResourceCategory;
  platform: 'MT4' | 'MT5' | 'MT4/MT5';
  version: string;
  description: string;
  detailMarkdown: string;
  releaseDate: string;
  downloads: number;
  author: {
    id: string;
    name: string;
    avatar: string;
    level: string;
    isPro?: boolean;
  };
  tags: string[];
  parameters: Parameter[];
  screenshots: string[];
  rating: number;
  ratingsCount: number;
  comments: Comment[];
  fileSize: string;
  isFree: boolean;
  price?: number;
}

export interface User {
  id: string;
  username: string;
  nickname: string;
  avatar: string;
  email: string;
  points: number;
  isVip: boolean;
  joinedAt: string;
}
