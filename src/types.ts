/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScriptLanguage = 'lua' | 'javascript' | 'python' | 'bash' | 'css' | 'html';

export interface Script {
  id: string;
  title: string;
  description: string;
  code: string;
  language: ScriptLanguage;
  category: string; // "Blox Fruits", "Pet Simulator X", "Web Utility", "General Roblox", "Tampermonkey", "Automation"
  gameName?: string; // Optional game name if it's a Roblox script
  views: number;
  likes: number;
  createdAt: string;
  author: string;
  isVerified: boolean;
  platform: ('PC' | 'Mobile' | 'Browser' | 'Universal')[];
  features: string[];
  isPatched?: boolean;
  requirement?: string; // "Requires Synapse X/Fluxus", "Requires Tampermonkey", "Python 3+", etc.
}

export interface Comment {
  id: string;
  scriptId: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface AIScriptRequest {
  prompt: string;
  language: ScriptLanguage;
  category: string;
}
