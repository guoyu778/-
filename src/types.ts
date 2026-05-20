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
  likedBy: string[]; // List of userIds who liked this comment
}

export interface Parameter {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export type ResourceCategory = 'ea' | 'indicator' | 'template' | 'script';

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
  screenshots: string[]; // Tailwind background gradient descriptions
  rating: number;
  ratingsCount: number;
  comments: Comment[];
  fileSize: string;
  isFree: boolean;
  price?: number; // Price in "积分" (points)
}

export interface User {
  id: string;
  username: string;
  nickname: string;
  avatar: string;
  email: string;
  points: number; // Demo platform currency for downloading premium assets
  isVip: boolean;
  joinedAt: string;
}
