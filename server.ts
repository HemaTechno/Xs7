import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { Script } from "./src/types";

// Seed Scripts Database
const mockScripts: Script[] = [
  {
    id: "1",
    title: "Jupiter Hub [Keyless] | Blox Fruits Auto-Farm & ESP",
    description: "The ultimate free, keyless hub for Blox Fruits Update 22. Supports fast attack speeds, level auto-farming, remote quest selection, teleportation across islands, safe chest collection, and visual ESP markers for players and fruits.",
    code: `--[[
    Jupiter Hub - Blox Fruits Update 22
    Created by: NeoLuaDev
    Status: VERIFIED & ACTIVE
--]]

getgenv().Config = {
    AutoFarm = true,
    FastAttack = true,
    SelectWeapon = "Melee", -- Melee / Sword / Fruit
    FarmIslands = true,
    ChestCollect = false,
    FruitESP = true,
    PlayerESP = false
}

print("Loading Jupiter Hub...")
-- Standard GUI Loader for Roblox Executor
loadstring(game:HttpGet("https://raw.githubusercontent.com/JupiterHub/Main/refs/heads/main/loader.lua"))()`,
    language: "lua",
    category: "Blox Fruits",
    gameName: "Blox Fruits",
    views: 1245,
    likes: 832,
    createdAt: "2026-05-24T12:00:00Z",
    author: "NeoLuaDev",
    isVerified: true,
    platform: ["PC", "Mobile"],
    features: ["Auto Farm Level", "Fast Attack v4", "Island Teleportation", "Chest Farmer", "Fruit & Player ESP"],
    requirement: "Requires Delta, Wave, Codex, or Fluxus Executor"
  },
  {
    id: "2",
    title: "Pet Simulator 99 Keyless Auto-Collect & Hatch v2.4",
    description: "Instant access auto-collecting script for Roblox Pet Simulator 99. Smoothly loops and collects coins, gems, secret keys, presents, and boosts. Includes fully customizable egg hatch speed multipliers, auto-combining potions, and mini-game teleports.",
    code: `--[[
    Pet Simulator 99 - Auto Collect & Hatch
    Created by: VortexExecutors
    Status: VERIFIED
--]]

_G.Config = {
    AutoCollectCoins = true,
    AutoCollectGems = true,
    AutoHatch = true,
    SelectedEgg = 85, -- Match egg ID
    AutoPotionCombine = true,
    AntiAFK = true
}

local PS99Loader = loadstring(game:HttpGet("https://raw.githubusercontent.com/VortexExec/PS99/main/eggcollector.lua"))
PS99Loader()`,
    language: "lua",
    category: "Pet Simulator 99",
    gameName: "Pet Simulator 99",
    views: 890,
    likes: 412,
    createdAt: "2026-05-24T18:30:00Z",
    author: "VortexExecutors",
    isVerified: true,
    platform: ["Universal"],
    features: ["Auto-Collect Drops", "Egg Hatch Macro", "Auto-Combine Runes/Potions", "Built-In Anti AFK Engine"],
    requirement: "Requires standard Mobile or PC Lua Executor"
  },
  {
    id: "3",
    title: "Universal Infinite Yield FE Command Line Admin",
    description: "The most legendary client-side command console for Roblox games. Includes over 400 powerful commands like Flying, Speed boosts, ESP wallhacks, Btools (Building tools), Teleports, Clip/NoClip, Spectate, and customization macros.",
    code: `--[[
    Infinite Yield FE
    Created by: Edge
    Universal Roblox Command Line Admin
--]]

print("Infinite Yield loading...")
loadstring(game:HttpGet('https://raw.githubusercontent.com/EdgeIY/infiniteyield/master/source'))()`,
    language: "lua",
    category: "General Roblox",
    gameName: "Universal Roblox",
    views: 3120,
    likes: 2150,
    createdAt: "2026-05-23T09:00:00Z",
    author: "Edge",
    isVerified: true,
    platform: ["PC", "Mobile"],
    features: ["450+ Commands", "Btools Injector", "Infinite Jump & Noclip", "Full ESP & Player Tracker", "Saveable Command Macros"],
    requirement: "Any functioning Roblox executor"
  },
  {
    id: "4",
    title: "Universal Dark Reader & Ad-Skipper Custom Script",
    description: "A high-performance JS user utility script for Tampermonkey / Violentmonkey. Instantly converts any website background into eye-friendly pitch-black theme mode, removes annoying popups, and accelerates YouTube ad intervals while instantly skipping regular ad panels.",
    code: `// ==UserScript==
// @name         Universal Dark Reader & Ad-Skipper
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Force dark mode on all sites and skip video ad duration timers.
// @author       ModderPro
// @match        *://*/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';
    // 1. Force dark background elements
    const filterCSS = "html { filter: invert(0.9) hue-rotate(180deg) !important; background-color: #0b0f19 !important; } img, video, iframe, canvas { filter: invert(1.11) hue-rotate(180deg) !important; }";
    if (typeof GM_addStyle !== 'undefined') {
        GM_addStyle(filterCSS);
    } else {
        const style = document.createElement('style');
        style.type = 'text/css';
        style.appendChild(document.createTextNode(filterCSS));
        document.documentElement.appendChild(style);
    }

    // 2. Youtube Ad Timer Fast Forward / Skip hook
    setInterval(() => {
        const video = document.querySelector('video');
        const adBtn = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-hover');
        if (adBtn) {
            adBtn.click();
            console.log("Ad skipped successfully.");
        }
        if (video && document.querySelector('.ad-showing')) {
            video.currentTime = video.duration || 999;
        }
    }, 400);
})();`,
    language: "javascript",
    category: "Web Utility",
    views: 650,
    likes: 388,
    createdAt: "2026-05-22T15:45:00Z",
    author: "ModderPro",
    isVerified: true,
    platform: ["Browser"],
    features: ["Inverted Eye-Safe Theme", "Universal Website Coverage", "Instant YouTube Video Ads Fast-Forward", "Lightweight RAM footprint"],
    requirement: "Requires Tampermonkey or Violentmonkey Browser Extension"
  },
  {
    id: "5",
    title: "Python Auto-Clicker & Coordinate Macro Script",
    description: "A beautiful script written in Python to map screen coordinates and automate high-speed clicking sequences. Built using standard asyncio threads to ensure high custom FPS clicking while checking toggle keys dynamically to prevent system freezes.",
    code: `import time
import threading
from pyautogui import click, position
import keyboard

# Python Automated Macro Clicker
toggle_key = 'q'    # Press Q to start/pause clicker
exit_key = 'esc'    # Press ESC to exit macro program

clicking = False
print(f"--- Coordinate Clicker Active ---")
print(f"Press '{toggle_key}' to toggling clicking.")
print(f"Press '{exit_key}' to close script.")

def click_thread():
    while True:
        if clicking:
            x, y = position()
            click(x, y)
            time.sleep(0.01) # Set speeds (0.01 = 100 clicks per second)
        time.sleep(0.001)

def toggle():
    global clicking
    clicking = not clicking
    print(f"Clicking: {'ENABLED' if clicking else 'PASSED'}")

keyboard.add_hotkey(toggle_key, toggle)
thread = threading.Thread(target=click_thread, daemon=True)
thread.start()

keyboard.wait(exit_key)
print("Script stopped.")`,
    language: "python",
    category: "Automation",
    views: 520,
    likes: 210,
    createdAt: "2026-05-21T10:15:00Z",
    author: "PyCodeWiz",
    isVerified: false,
    platform: ["PC"],
    features: ["Toggle Macro Key Check", "Cursor Coordinate Targeting", "Up to 200 Clicks/Second", "Safe Exit Exception Triggers"],
    requirement: "Requires Python 3.8+ with 'pyautogui' and 'keyboard' modules"
  }
];

// In-Memory Script DB
const scriptsDatabase: Script[] = [...mockScripts];

// Initialize Express
async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // ----------------------------------------------------
  // LAZY GEMINI CLIENT INITIALIZER
  // See React / Fullstack guide: Always lazy initialize
  // ----------------------------------------------------
  let geminiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!geminiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not configured in Settings > Secrets.");
      }
      geminiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return geminiClient;
  }

  // 1. GET ALL SCRIPTS AND UTILITIES
  app.get("/api/scripts", (req, res) => {
    try {
      const { search, category, language } = req.query;
      let filtered = [...scriptsDatabase];

      if (search) {
        const searchStr = (search as string).toLowerCase();
        filtered = filtered.filter(s => 
          s.title.toLowerCase().includes(searchStr) ||
          s.description.toLowerCase().includes(searchStr) ||
          s.author.toLowerCase().includes(searchStr) ||
          (s.gameName && s.gameName.toLowerCase().includes(searchStr))
        );
      }

      if (category && category !== "all") {
        filtered = filtered.filter(s => s.category === category);
      }

      if (language && language !== "all") {
        filtered = filtered.filter(s => s.language === language);
      }

      // Sort by newest or likes or quality
      filtered.sort((a, b) => b.likes - a.likes || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      
      res.json(filtered);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 2. CREATE / PUBLISH SCRIPT
  app.post("/api/scripts", (req, res) => {
    try {
      const { title, description, code, language, category, gameName, author, platform, requirement, features } = req.body;

      if (!title || !description || !code || !language || !category) {
        return res.status(400).json({ error: "Required fields are missing: title, description, code, language, category are mandatory." });
      }

      const featureList = Array.isArray(features) ? features : features ? [features] : ["Quick Action Loader"];

      const newScript: Script = {
        id: (scriptsDatabase.length + 1).toString(),
        title: title.trim(),
        description: description.trim(),
        code: code,
        language: language,
        category: category.trim(),
        gameName: gameName ? gameName.trim() : undefined,
        views: 0,
        likes: 0,
        createdAt: new Date().toISOString(),
        author: author ? author.trim() : "AnonymousUser",
        isVerified: false,
        platform: Array.isArray(platform) ? platform : ["PC"],
        features: featureList,
        requirement: requirement ? requirement.trim() : "Any modern execution suite"
      };

      scriptsDatabase.unshift(newScript);
      res.status(201).json(newScript);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 3. UPVOTE SCRIPT
  app.post("/api/scripts/:id/like", (req, res) => {
    try {
      const { id } = req.params;
      const scriptIndex = scriptsDatabase.findIndex(s => s.id === id);
      if (scriptIndex === -1) {
        return res.status(404).json({ error: "Script not found." });
      }
      scriptsDatabase[scriptIndex].likes += 1;
      res.json({ success: true, likes: scriptsDatabase[scriptIndex].likes });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 4. INCREMENT STATIC VIEW COUNTER
  app.post("/api/scripts/:id/view", (req, res) => {
    try {
      const { id } = req.params;
      const scriptIndex = scriptsDatabase.findIndex(s => s.id === id);
      if (scriptIndex === -1) {
        return res.status(404).json({ error: "Script not found." });
      }
      scriptsDatabase[scriptIndex].views += 1;
      res.json({ success: true, views: scriptsDatabase[scriptIndex].views });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 5. GEMINI AI: SCRIPT GENERATOR
  app.post("/api/gemini/generate-script", async (req, res) => {
    try {
      const { prompt, language, category } = req.body;
      if (!prompt || !language) {
        return res.status(400).json({ error: "Prompt and Language are required to formulate the generator sequence." });
      }

      const client = getGeminiClient();
      
      // Let's formulate a rigid prompt that forces the AI to reply in clean XML or strict separation
      const systemPrompt = `You are a professional, expert software generator specialized in game script modification, Roblox Lua executors, Tampermonkey bookmarklets, automation tasks, and custom coding scripts.
      Your goal is to generate high-performance, safe, keyless code written in the requested programming language: ${language}.
      Also provide a clear and engaging Description/Overview of the script features, instructions on how to run it, and any prerequisite software required in a helpful markdown block format.
      Keep the code secure, fast, and highly realistic. If Roblox Lua is requested, model a clean loader style with comments. If Python is requested, write valid executable code.`;

      const promptInput = `Generate a fully functional ${language} script or application tool for category: "${category}". 
      Request description: "${prompt}"

      Please format your response into two sections:
      1. CODE: (Surround the exact executable program code with a triple backtick codeblock with language identifier like \`\`\`${language} \n ... \n \`\`\`)
      2. INSTRUCTIONS: (Include description, installation prerequisites, and usage steps in a beautifully detailed markdown format)`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptInput,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.8,
        }
      });

      const textOutput = response.text || "";
      res.json({ output: textOutput });
    } catch (error: any) {
      console.error("Gemini Generate Error:", error);
      res.status(500).json({ 
        error: error.message.includes("GEMINI_API_KEY") 
          ? "The Gemini API key is missing. Please make sure process.env.GEMINI_API_KEY is configured." 
          : "AIServer: " + error.message 
      });
    }
  });

  // 6. GEMINI AI: SCRIPT ANALYZER / EXPLAINER
  app.post("/api/gemini/explain-script", async (req, res) => {
    try {
      const { scriptTitle, scriptCode, scriptLanguage } = req.body;
      if (!scriptCode || !scriptLanguage) {
        return res.status(400).json({ error: "Script code and Language parameters are mandatory for auditing." });
      }

      const client = getGeminiClient();

      const systemPrompt = `You are an elite, highly security-conscious cyber auditor and scripting expert. 
      Your task is to analyze, explain, audit, check for security warnings, and review any requested scripts.
      Explain the functions step-by-step, verify whether it accesses malicious remote telemetry or keyloggers (ensure safety check), and suggest optional optimization steps.`;

      const promptInput = `Analyze this code titled "${scriptTitle || 'Custom Script'}" written in language "${scriptLanguage}":
      \n\`\`\`${scriptLanguage}\n${scriptCode}\n\`\`\`\n
      Please output a markdown report containing:
      - **Summary Analysis**: A high-level description of what the script achieves.
      - **How It Works**: A neat step-by-step breakdown of the functions/modules.
      - **Security Audit**: An evaluation of the code safety (e.g., checks for hidden HTTP requests, infinite freeze loops, backdoor risk, discord webhooks or telemetry trackers). Give it a "Safety Status" badge like Safe / Caution / Unsafe.
      - **Suggested Improvements / Optimizations**: 1-2 code ideas to make the script run faster or consume less RAM.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptInput,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.6,
        }
      });

      const textOutput = response.text || "";
      res.json({ audit: textOutput });
    } catch (error: any) {
      console.error("Gemini Analyze Error:", error);
      res.status(500).json({ 
        error: error.message.includes("GEMINI_API_KEY") 
          ? "The Gemini API key is missing. Ensure process.env.GEMINI_API_KEY is specified." 
          : "AIServer: " + error.message 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Scripts & Apps Hub Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
