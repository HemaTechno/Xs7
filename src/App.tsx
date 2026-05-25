/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Search, 
  PlusCircle, 
  Sparkles, 
  Copy, 
  Check, 
  ShieldCheck, 
  Eye, 
  ThumbsUp, 
  ArrowLeft, 
  Cpu, 
  Languages, 
  ArrowUpDown, 
  CornerDownRight, 
  Code,
  Smartphone,
  Laptop,
  Globe,
  HelpCircle,
  AlertTriangle,
  Send,
  Loader2
} from "lucide-react";
import { Script, ScriptLanguage } from "./types";

const translations = {
  ar: {
    title: "مستودع السكربتات والتطبيقات",
    subtitle: "المستودع الأسرع والأذكى للسكربتات، الألعاب، وأدوات الأتمتة المدعومة بالذكاء الاصطناعي",
    searchPlaceholder: "ابحث عن سكربت، لعبة، أو مطور...",
    all: "الكل",
    categories: "الفئات",
    languages: "لغات البرمجة",
    verified: "موثق وآمن",
    tested: "تم اختباره",
    views: "مشاهدة",
    likes: "إعجاب",
    copyCode: "نسخ الكود",
    copied: "تم النسخ!",
    viewScript: "عرض السكربت والتفاصيل",
    tabBrowse: "🔎 تصفح السكربتات",
    tabGenerate: "🤖 منشئ السكربتات الذكي",
    tabPublish: "📤 انشر سكربت جديد",
    publishTitle: "شارك سكربت أو أداة جديدة",
    publishDesc: "انشر عملك الآن ليكون متاحاً وسهلاً للنسخ والتعديل من قِبل آلاف المطورين واللاعبين.",
    inputTitle: "عنوان السكربت",
    inputCategory: "اللعبة أو الفئة (مثال: Blox Fruits, Web Utility)",
    inputLanguage: "لغة البرمجة",
    inputAuthor: "اسم المطور / الناشر",
    inputCode: "أدخل الكود البرمجي هنا...",
    inputRequirement: "المتطلبات (مثال: يحتاج مفسر Delta Executor أو Python 3+)",
    inputFeatures: "الميزات الرئيسية (افصل بينها بفاصلة)",
    buttonPublish: "نشر السكربت الآن",
    aiExplainer: "🤖 شرح وفحص بالذكاء الاصطناعي",
    aiAuditing: "جاري تشغيل مصفوفة الأمان وفحص الكود...",
    aiExplainHero: "ادعُ خبير الأمان ومفسر الأكواد من Gemini ليفحص هذا الكود، ويتأكد من خلوه من الثغرات أو روابط الخداع، ويشرح لك طريقة تشغيله خطوة بخطوة!",
    aiGeneratorTitle: "منشئ الأكواد والسكربتات بالذكاء الاصطناعي",
    aiGeneratorDesc: "اكتب ما ترغب في برمجته بلغة طبيعية بسيطة، وسيقوم نموذج Gemini بكتابة الكود وتحسينه لك فوراً مع تعليمات التشغيل.",
    aiPromptPlaceholder: "مثال: اكتب سكربت لجمع الصناديق تلقائياً في لعبة Blox Fruits، أو سكربت بايثون لتحميل الفيديوهات...",
    generateBtn: "برمجة وتوليد السكربت",
    generating: "جاري تحليل خوارزميات السكربت وبناء الكود...",
    aiSafetyVerified: "تم الفحص الأمني بنجاح",
    aiSafetyCaution: "حالة الحذر",
    aiOptimization: "إرشادات التشغيل والتحسين",
    backToBrowse: "العودة للرئيسية",
    copiedNotify: "تم نسخ النص إلى الحافظة بنجاح!",
    noScripts: "لم يتم العثور على سكربتات تطابق هذا البحث.",
    statsLabel: "إحصائيات المنصة",
    totalScripts: "إجمالي السكربتات",
    authorName: "الناشر",
    platformLabel: "المنصات المدعومة",
    allPlatforms: "جميع المنصات",
    instructionTitle: "طريقة الاستخدام والتشغيل",
    featuresLabel: "الميزات والخصائص",
    successPublish: "🎉 تم نشر السكربت الخاص بك بنجاح وهو متاح للجميع الآن!",
    successLike: "شكراً لتصويتك بالدعم!",
    runAudit: "ابدأ الفحص بـ Gemini AI",
    aboutHub: "عن المنصة"
  },
  en: {
    title: "Scripts & Apps Hub",
    subtitle: "The fastest, smartest depository for Roblox scripts, web tools, and AI-powered macros",
    searchPlaceholder: "Search scripts, game names, or authors...",
    all: "All",
    categories: "Categories",
    languages: "Languages",
    verified: "Verified & Safe",
    tested: "Tested",
    views: "views",
    likes: "likes",
    copyCode: "Copy Code",
    copied: "Copied!",
    viewScript: "View Script & Details",
    tabBrowse: "🔎 Browse Scripts",
    tabGenerate: "🤖 AI Script Maker",
    tabPublish: "📤 Publish Script",
    publishTitle: "Publish a New Tool/Script",
    publishDesc: "Share your scripts with the developer community and gamers instantly.",
    inputTitle: "Script Title",
    inputCategory: "Game / Category (e.g., Blox Fruits, Web Utility)",
    inputLanguage: "Programming Language",
    inputAuthor: "Developer Name",
    inputCode: "Paste Javascript, Python, or Lua code here...",
    inputRequirement: "Requirements (e.g., Delta Executor, Tampermonkey, Python 3+)",
    inputFeatures: "Key Features (comma-separated)",
    buttonPublish: "Submit & Publish Script",
    aiExplainer: "🤖 AI Audit & Explainer",
    aiAuditing: "Analyzing safety matrices and code safety...",
    aiExplainHero: "Let Gemini examine this code block for security backdoors, malicious webhooks, review performance, and explain its operations step-by-step.",
    aiGeneratorTitle: "AI Script Generator & Developer Assistant",
    aiGeneratorDesc: "Enter what you want in human natural language, and let Gemini compile optimized code for you with integration guidelines.",
    aiPromptPlaceholder: "e.g., Write a Roblox script to auto-farm chest collectibles, or a Python script to speed up file conversions...",
    generateBtn: "Generate Customized Script",
    generating: "AI is compounding script algorithms...",
    aiSafetyVerified: "Audit Verified Safe",
    aiSafetyCaution: "Caution Status",
    aiOptimization: "Optimization & Usage Guide",
    backToBrowse: "Back to Browse",
    copiedNotify: "Copied to clipboard successfully!",
    noScripts: "No scripts found matching this query.",
    statsLabel: "Platform Stats",
    totalScripts: "Total Scripts",
    authorName: "Developer",
    platformLabel: "Supported Platforms",
    allPlatforms: "All Platforms",
    instructionTitle: "How to run and execute",
    featuresLabel: "Features & Attributes",
    successPublish: "🎉 Your script has been published successfully and is now active!",
    successLike: "Thanks for your upvote support!",
    runAudit: "Fulfill Audit with Gemini AI",
    aboutHub: "About Hub"
  }
};

const CATEGORIES = ["all", "Blox Fruits", "Pet Simulator 99", "General Roblox", "Web Utility", "Automation"];
const LANGUAGES: (ScriptLanguage | "all")[] = ["all", "lua", "javascript", "python", "bash"];

// Visual Loading phrases for simulated decompiling effect during Gemini loads
const arabLoadingTexts = [
  "جاري استدعاء مفسر Gemini البرمجي...",
  "يتم الآن فحص الكود بحثًا عن اتصالات عن بعد مريبة...",
  "تحليل مصفوفة الأمان وهياكل الاستدعاء...",
  "التحقق من عدم وجود سحب بيانات عشوائي (Telemetries)...",
  "تبسيط وتفكيك الكود البرمجي لسهولة فهمه..."
];

const engLoadingTexts = [
  "Invoking backend Gemini code analyzer...",
  "Scanning strings for hidden discord webhooks...",
  "Decompiling functional variables and memory states...",
  "Validating security structures and webhook triggers...",
  "Drafting a comprehensive operations breakdown..."
];

export default function App() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [activeTab, setActiveTab] = useState<"browse" | "generate" | "publish">("browse");
  
  // Scripts and Filter States
  const [scripts, setScripts] = useState<Script[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState<ScriptLanguage | "all">("all");
  const [loadingScripts, setLoadingScripts] = useState(false);
  
  // Notification States
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Active Selected Script for detail modal
  const [selectedScript, setSelectedScript] = useState<Script | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Script Explainer states
  const [explainerAudit, setExplainerAudit] = useState<string | null>(null);
  const [explainerLoading, setExplainerLoading] = useState(false);
  const [loadingStepText, setLoadingStepText] = useState("");

  // AI Script Maker Generator States
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLanguage, setAiLanguage] = useState<ScriptLanguage>("lua");
  const [aiCategory, setAiCategory] = useState("Blox Fruits");
  const [aiOutputCode, setAiOutputCode] = useState<string>("");
  const [aiOutputInstructions, setAiOutputInstructions] = useState<string>("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiCopied, setAiCopied] = useState(false);

  // Publish Form States
  const [publishForm, setPublishForm] = useState({
    title: "",
    description: "",
    code: "",
    language: "lua" as ScriptLanguage,
    category: "Blox Fruits",
    customCategory: "",
    author: "",
    requirement: "",
    features: "",
    platformPC: true,
    platformMobile: true,
    platformBrowser: false,
  });

  const t = translations[lang];

  // Load scripts on boot or filter change
  useEffect(() => {
    fetchScripts();
  }, [search, selectedCategory, selectedLanguage]);

  const fetchScripts = async () => {
    setLoadingScripts(true);
    try {
      const q = new URLSearchParams();
      if (search) q.append("search", search);
      if (selectedCategory !== "all") q.append("category", selectedCategory);
      if (selectedLanguage !== "all") q.append("language", selectedLanguage);

      const res = await fetch(`/api/scripts?${q.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setScripts(data);
      }
    } catch (e) {
      console.error("Error fetching scripts: ", e);
    } finally {
      setLoadingScripts(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Upvote Script handler
  const handleLike = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      const res = await fetch(`/api/scripts/${id}/like`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setScripts(prev => prev.map(s => s.id === id ? { ...s, likes: data.likes } : s));
        if (selectedScript && selectedScript.id === id) {
          setSelectedScript(prev => prev ? { ...prev, likes: data.likes } : null);
        }
        showToast(t.successLike);
      }
    } catch (err) {
      console.error("Error upvoting: ", err);
    }
  };

  // View counter tracking
  const handleView = async (script: Script) => {
    setSelectedScript(script);
    setExplainerAudit(null); // Clear previous audit when opening a new one
    try {
      const res = await fetch(`/api/scripts/${script.id}/view`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setScripts(prev => prev.map(s => s.id === script.id ? { ...s, views: data.views } : s));
        setSelectedScript(prev => prev ? { ...prev, views: data.views } : null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Copy code utility
  const handleCopyCode = (codeText: string, targetId: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedId(targetId);
    showToast(t.copiedNotify);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Submit script publishing
  const handlePublishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!publishForm.title || !publishForm.description || !publishForm.code) {
      alert("Please fill all required inputs!");
      return;
    }

    const finalCategory = publishForm.category === "custom" && publishForm.customCategory
      ? publishForm.customCategory
      : publishForm.category;

    const selectedPlatforms: ('PC' | 'Mobile' | 'Browser' | 'Universal')[] = [];
    if (publishForm.platformPC) selectedPlatforms.push("PC");
    if (publishForm.platformMobile) selectedPlatforms.push("Mobile");
    if (publishForm.platformBrowser) selectedPlatforms.push("Browser");
    if (selectedPlatforms.length === 0) selectedPlatforms.push("Universal");

    const featArray = publishForm.features
      ? publishForm.features.split(",").map(f => f.trim()).filter(Boolean)
      : ["Optimized Code execution"];

    const payload = {
      title: publishForm.title,
      description: publishForm.description,
      code: publishForm.code,
      language: publishForm.language,
      category: finalCategory,
      author: publishForm.author || "GuestDeveloper",
      platform: selectedPlatforms,
      requirement: publishForm.requirement || "No secondary executors needed",
      features: featArray
    };

    try {
      const r = await fetch("/api/scripts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (r.ok) {
        setPublishForm({
          title: "",
          description: "",
          code: "",
          language: "lua",
          category: "Blox Fruits",
          customCategory: "",
          author: "",
          requirement: "",
          features: "",
          platformPC: true,
          platformMobile: true,
          platformBrowser: false,
        });
        showToast(t.successPublish);
        setActiveTab("browse");
        fetchScripts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Trigger Gemini safety check & explain 
  const runCodeExplainer = async () => {
    if (!selectedScript) return;
    setExplainerLoading(true);
    setExplainerAudit(null);

    // Dynamic phrase rotator to make it highly immersive
    const steps = lang === "ar" ? arabLoadingTexts : engLoadingTexts;
    let stepCount = 0;
    setLoadingStepText(steps[0]);
    const interval = setInterval(() => {
      stepCount = (stepCount + 1) % steps.length;
      setLoadingStepText(steps[stepCount]);
    }, 2800);

    try {
      const r = await fetch("/api/gemini/explain-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scriptTitle: selectedScript.title,
          scriptCode: selectedScript.code,
          scriptLanguage: selectedScript.language
        })
      });
      clearInterval(interval);
      const data = await r.json();
      if (r.ok) {
        setExplainerAudit(data.audit);
      } else {
        setExplainerAudit(`⚠️ Error: ${data.error}`);
      }
    } catch (err: any) {
      clearInterval(interval);
      setExplainerAudit(`⚠️ Error contacting server-side model: ${err.message}`);
    } finally {
      setExplainerLoading(false);
    }
  };

  // Trigger Gemini Script Generation
  const runCodeGenerator = async () => {
    if (!aiPrompt.trim()) return;
    setAiGenerating(true);
    setAiOutputCode("");
    setAiOutputInstructions("");

    try {
      const r = await fetch("/api/gemini/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: aiPrompt,
          language: aiLanguage,
          category: aiCategory
        })
      });
      const data = await r.json();
      if (r.ok) {
        // Parse code out of response
        const text = data.output;
        const codeBlockRegex = /```[a-zA-Z]*([\s\S]*?)```/g;
        const codes: string[] = [];
        let match;
        while ((match = codeBlockRegex.exec(text)) !== null) {
          codes.push(match[1].trim());
        }

        if (codes.length > 0) {
          setAiOutputCode(codes[0]);
          // Clean code section to form description instructions
          const instructions = text.replace(codeBlockRegex, "").trim();
          setAiOutputInstructions(instructions);
        } else {
          // Fallback if triple backticks are absent
          setAiOutputCode(text);
          setAiOutputInstructions("Code parsed directly from system generation guidelines.");
        }
      } else {
        setAiOutputInstructions(`⚠️ Error: ${data.error}`);
      }
    } catch (err: any) {
      setAiOutputInstructions(`⚠️ Connection timeout or error: ${err.message}`);
    } finally {
      setAiGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] font-sans selection:bg-blue-500/20 selection:text-[#111827]" dir={lang === "ar" ? "rtl" : "ltr"}>
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white border border-gray-200 border-l-4 border-l-blue-600 text-[#111827] px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 min-w-[300px]"
          >
            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
            <span className="text-sm font-semibold">{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cyber-themed Header Backdrop Grid */}
      <div className="relative overflow-hidden bg-white border-b border-gray-200 py-8 sm:py-12">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          
          {/* Top meta line */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
              <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse" />
              <span className="text-[11px] font-mono font-bold tracking-wide text-blue-700">
                AI GATEWAY: ONLINE
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Language Switcher Button */}
              <button 
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-gray-300 text-[12px] font-bold text-gray-700 px-3.5 py-1.5 rounded-lg cursor-pointer transition-all active:scale-95 shadow-sm"
              >
                <Languages className="w-4 h-4 text-blue-600" />
                <span>{lang === "ar" ? "English" : "العربية"}</span>
              </button>
            </div>
          </div>

          {/* Hub Title and branding */}
          <div className="text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center sm:justify-start mb-3">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
                <Terminal className="w-8 h-8 text-blue-600 stroke-[2]" />
              </div>
              <div className={lang === "ar" ? "text-right" : "text-left"}>
                <h1 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tighter text-[#111827] capitalize">
                  {t.title}
                </h1>
                <p className="text-xs text-gray-400 tracking-wider font-mono mt-0.5 font-semibold">
                  RELEASE V1.0.8 // STABLE ENGINE
                </p>
              </div>
            </div>

            <p className={`text-sm text-gray-500 max-w-2xl mt-4 leading-relaxed font-medium ${lang === "ar" ? "sm:text-right" : "sm:text-left"}`}>
              {t.subtitle}
            </p>
          </div>

          {/* Quick numbers line */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-8 mt-8 pt-6 border-t border-gray-100">
            <div className="text-center sm:text-left">
              <span className="block text-xs text-gray-400 uppercase tracking-widest font-mono font-bold">
                {t.totalScripts}
              </span>
              <span className="text-lg sm:text-xl font-bold text-blue-600">
                {loadingScripts ? "..." : scripts.length}
              </span>
            </div>
            
            <div className="w-px h-8 bg-gray-200 hidden sm:block" />

            <div className="text-center sm:text-left">
              <span className="block text-xs text-gray-400 uppercase tracking-widest font-mono font-bold">
                AI COGNITION
              </span>
              <span className="text-lg sm:text-xl font-bold text-blue-600">
                Gemini-3.5
              </span>
            </div>

            <div className="w-px h-8 bg-gray-200 hidden sm:block" />

            <div className="text-center sm:text-left">
              <span className="block text-xs text-gray-400 uppercase tracking-widest font-mono font-bold">
                SECURE SANDBOX
              </span>
              <span className="text-lg sm:text-xl font-bold text-blue-600">
                Keyless Core
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Content Sections */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Navigation Tabs Bar */}
        <div className="flex border-b border-gray-200 mb-8 overflow-x-auto no-scrollbar gap-2">
          
          <button 
            onClick={() => setActiveTab("browse")}
            className={`cursor-pointer px-6 py-3.5 text-sm font-semibold transition-all duration-200 border-b-2 shrink-0 ${
              activeTab === "browse" 
                ? "border-blue-600 text-blue-600 bg-blue-50/40" 
                : "border-transparent text-gray-500 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            {t.tabBrowse}
          </button>

          <button 
            onClick={() => {
              setActiveTab("generate");
              setAiOutputCode("");
              setAiOutputInstructions("");
            }}
            className={`cursor-pointer px-6 py-3.5 text-sm font-semibold transition-all duration-200 border-b-2 shrink-0 ${
              activeTab === "generate" 
                ? "border-blue-600 text-blue-600 bg-blue-50/40" 
                : "border-transparent text-gray-500 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            {t.tabGenerate}
          </button>

          <button 
            onClick={() => setActiveTab("publish")}
            className={`cursor-pointer px-6 py-3.5 text-sm font-semibold transition-all duration-200 border-b-2 shrink-0 ${
              activeTab === "publish" 
                ? "border-blue-600 text-blue-600 bg-blue-50/40" 
                : "border-transparent text-gray-500 hover:text-blue-600 hover:bg-gray-50"
            }`}
          >
            {t.tabPublish}
          </button>

        </div>

        {/* Tab 1: Browse Scripts */}
        {activeTab === "browse" && (
          <div>
            
            {/* Filter Suite */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                {/* Text Search Input */}
                <div className="relative md:col-span-5">
                  <span className="absolute inset-y-0 right-3 flex items-center pl-2 pointer-events-none text-gray-400">
                    <Search className="w-5 h-5" />
                  </span>
                  <input 
                    type="text" 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full bg-gray-100/80 border border-transparent focus:bg-white focus:border-blue-500 rounded-xl py-3 pr-10 pl-4 text-sm text-[#111827] outline-none transition-all placeholder:text-gray-400 font-medium"
                  />
                  {search && (
                    <button 
                      onClick={() => setSearch("")}
                      className="absolute inset-y-0 left-3 flex items-center pr-2 font-mono text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      × Clear
                    </button>
                  )}
                </div>

                {/* Categories filtering selection */}
                <div className="md:col-span-3">
                  <div className="flex items-center gap-1.5 mb-1 text-[11px] font-mono font-bold text-gray-500 uppercase tracking-wider">
                    <span>{t.categories}</span>
                  </div>
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-gray-100/80 border border-transparent focus:bg-white focus:border-blue-500 text-sm text-gray-700 outline-none rounded-xl py-3 px-4 transition-all cursor-pointer font-medium"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat === "all" ? t.all : cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Language selection filter */}
                <div className="md:col-span-3">
                  <div className="flex items-center gap-1.5 mb-1 text-[11px] font-mono font-bold text-gray-500 uppercase tracking-wider">
                    <span>{t.languages}</span>
                  </div>
                  <select 
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value as ScriptLanguage | "all")}
                    className="w-full bg-gray-100/80 border border-transparent focus:bg-white focus:border-blue-500 text-sm text-gray-700 outline-none rounded-xl py-3 px-4 transition-all cursor-pointer font-medium uppercase font-mono"
                  >
                    {LANGUAGES.map((langOpt) => (
                      <option key={langOpt} value={langOpt} className="uppercase font-mono">
                        {langOpt === "all" ? t.all : langOpt.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Reset filters */}
                <div className="md:col-span-1 pt-4 md:pt-0">
                  <button 
                    onClick={() => {
                      setSearch("");
                      setSelectedCategory("all");
                      setSelectedLanguage("all");
                    }}
                    className="w-full md:w-auto h-11 border border-dashed border-gray-300 hover:border-blue-600/50 hover:bg-gray-50 text-gray-500 hover:text-blue-600 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center justify-center font-bold"
                    title="Reset All Filters"
                  >
                    Reset
                  </button>
                </div>

              </div>
            </div>

            {/* List Header & Ordering note */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-600" />
                <span>{selectedCategory === "all" ? t.all : selectedCategory} Scripts</span>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                  {scripts.length}
                </span>
              </h2>

              <div className="text-xs text-gray-500 font-mono hidden sm:flex items-center gap-2 font-semibold">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sorted by Likes & Quality</span>
              </div>
            </div>

            {/* Script card grid */}
            {loadingScripts ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                <p className="text-sm font-mono text-gray-500">Loading modules index...</p>
              </div>
            ) : scripts.length === 0 ? (
              <div className="bg-white border border-dashed border-gray-300 rounded-2xl py-16 px-4 text-center shadow-sm">
                <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-sm font-medium">{t.noScripts}</p>
                <button 
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("all");
                    setSelectedLanguage("all");
                  }}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer transition-all active:scale-95 shadow-sm"
                >
                  {lang === "ar" ? "إظهار الكل" : "Reset Filters"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {scripts.map((script, idx) => (
                  <motion.div 
                    key={script.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group bg-white hover:border-blue-500/30 border border-gray-200 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md shadow-sm"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full border border-blue-100">
                          {script.language.toUpperCase()}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {script.isVerified ? (
                            <div className="flex items-center gap-1 text-[11px] text-green-700 font-bold bg-green-50 px-2.5 py-0.5 rounded-full border border-green-100">
                              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                              <span>{t.verified}</span>
                            </div>
                          ) : (
                            <span className="text-[11px] text-amber-700 font-bold bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-100">
                              {t.tested}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Header Title & Game details */}
                      <h3 className="text-[15px] font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                        {script.title}
                      </h3>
                      
                      <p className="text-xs text-gray-500 font-mono mt-1 mb-3 flex items-center gap-1">
                        <span className="text-blue-600 font-bold">@</span>
                        <span className="text-gray-700 font-bold shrink-0">{script.category}</span>
                        {script.gameName && (
                          <>
                            <span className="text-gray-300">•</span>
                            <span className="text-gray-500 truncate max-w-[120px]">{script.gameName}</span>
                          </>
                        )}
                      </p>

                      {/* Short Description */}
                      <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed mb-4">
                        {script.description}
                      </p>

                      {/* Platforms visual row */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-4">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono shrink-0 mr-1 font-bold">{t.platformLabel}:</span>
                        {script.platform.map(p => (
                          <span key={p} className="text-[10px] font-mono text-gray-600 bg-gray-50 border border-gray-250 px-2 py-0.5 rounded-md flex items-center gap-1 font-semibold">
                            {p === "PC" && <Laptop className="w-3 h-3 text-blue-600" />}
                            {p === "Mobile" && <Smartphone className="w-3 h-3 text-blue-600" />}
                            {p === "Browser" && <Globe className="w-3 h-3 text-blue-600" />}
                            <span>{p}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom stats row & main call to action */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2 mt-auto">
                      
                      {/* Count of likes & views */}
                      <div className="flex items-center gap-3 text-[11px] font-mono text-gray-500 font-semibold">
                        <button 
                          onClick={(e) => handleLike(script.id, e)}
                          className="flex items-center gap-1.5 hover:text-blue-600 transition-colors cursor-pointer text-gray-600"
                          title="Like Script"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{script.likes}</span>
                        </button>

                        <div className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          <span>{script.views}</span>
                        </div>
                      </div>

                      {/* View details button CTA */}
                      <button 
                        onClick={() => handleView(script)}
                        className="bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-100 hover:border-transparent text-xs font-bold py-2 px-3.5 rounded-xl cursor-pointer transition-all active:scale-95"
                      >
                        {t.viewScript}
                      </button>

                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* About platform footer details */}
            <div className="mt-16 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 justify-between shadow-sm">
              <div className={lang === "ar" ? "text-right" : "text-left"}>
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2 justify-center md:justify-start">
                  <Cpu className="w-5 h-5 text-blue-600" />
                  <span>{t.aboutHub}</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 max-w-2xl leading-relaxed font-medium">
                  {lang === "ar" 
                    ? "منصة متكاملة لنشر ومشاركة الأكواد، السكربتات البرمجية، وتطبيقات الألعاب آلياً. يتيح لك الموقع نسخ الأكواد مباشرة بضغطة زر واحدة، فحص الأكواد المشبوهة بالذكاء الاصطناعي مجاناً، أو توليد كود مخصص بالكامل في دقائق."
                    : "An all-in-one registry designed to share script models, gaming tools, and browser extensions. Leverage server-side audits with Gemini AI to understand third party scripts effortlessly without execution hazards."}
                </p>
              </div>

              <div className="flex items-center gap-2 border border-green-100 px-4 py-3 rounded-2xl bg-green-50 text-green-700 font-bold shrink-0">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-mono">SERVER VERIFICATION ENGINE ACTIVE</span>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: AI generator code tool */}
        {activeTab === "generate" && (
          <div className="max-w-4xl mx-auto">
            
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 mb-8 relative">
              
              {/* Animated sparkles element */}
              <div className="absolute top-4 right-4 text-blue-600/30">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              <h2 className={`text-xl font-bold text-gray-900 mb-2 ${lang === "ar" ? "text-right" : "text-left"}`}>
                {t.aiGeneratorTitle}
              </h2>
              <p className={`text-sm text-gray-500 mb-6 ${lang === "ar" ? "text-right" : "text-left"}`}>
                {t.aiGeneratorDesc}
              </p>

              {/* Form Input fields */}
              <div className="space-y-5">
                
                {/* Visual Settings selections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Select programming language */}
                  <div>
                    <label className="block text-xs text-gray-500 font-bold uppercase mb-1.5">{t.inputLanguage}</label>
                    <select 
                      value={aiLanguage}
                      onChange={(e) => setAiLanguage(e.target.value as ScriptLanguage)}
                      className="w-full bg-gray-100/80 border border-transparent focus:bg-white focus:border-blue-500 rounded-xl py-3 px-4 text-sm text-gray-700 font-semibold outline-none transition-all"
                    >
                      <option value="lua">LUA (Roblox Executors)</option>
                      <option value="javascript">JAVASCRIPT (Tampermonkey / Bookmark)</option>
                      <option value="python">PYTHON (Automation Macro)</option>
                      <option value="bash">BASH (System Scripts / Terminal)</option>
                    </select>
                  </div>

                  {/* Program category selection */}
                  <div>
                    <label className="block text-xs text-gray-500 font-bold uppercase mb-1.5">{t.categories}</label>
                    <select 
                      value={aiCategory}
                      onChange={(e) => setAiCategory(e.target.value)}
                      className="w-full bg-gray-100/80 border border-transparent focus:bg-white focus:border-blue-500 rounded-xl py-3 px-4 text-sm text-gray-700 font-semibold outline-none transition-all"
                    >
                      <option value="Blox Fruits">Roblox - Blox Fruits</option>
                      <option value="Pet Simulator 99">Roblox - Pet Simulator 99</option>
                      <option value="General Roblox">Roblox - General Hub</option>
                      <option value="Web Utility">Browser Extension Tool</option>
                      <option value="Automation font-semibold">Python Macro / OS Automation</option>
                    </select>
                  </div>

                </div>

                {/* Main prompting narrative */}
                <div>
                  <label className="block text-xs text-gray-500 font-bold uppercase mb-1.5">
                    {lang === "ar" ? "وصف وظيفة السكربت المطلوب" : "Detailed Prompt Instructions"}
                  </label>
                  <textarea 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    rows={4}
                    placeholder={t.aiPromptPlaceholder}
                    className="w-full bg-gray-100/80 border border-transparent focus:bg-white focus:border-blue-500 rounded-xl p-4 text-sm text-gray-800 font-medium outline-none transition-all placeholder:text-gray-400 line-normal"
                  />
                </div>

                {/* Ideas list shortcuts */}
                <div>
                  <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider block mb-2 font-bold">💡 Quick Prompt Templates:</span>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <button 
                      onClick={() => {
                        setAiPrompt(lang === "ar" 
                          ? "اكتب سكربت بلغة لوا لروبلوكس يقوم بجمع الصناديق تلقائياً والتحرك إليها مع حماية كاملة من الطرد ضد التدابير المضادة." 
                          : "Roblox Lua chest collector macro that loops teleports to random level chests but limits speed dynamically to avoid kick anti-cheat."
                        );
                        setAiLanguage("lua");
                      }}
                      className="bg-gray-100 hover:bg-gray-200 border border-transparent hover:border-blue-500/10 text-gray-650 hover:text-blue-600 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                    >
                      {lang === "ar" ? "جمع الصناديق في روبلوكس (Lua)" : "Lua Bypass Chest Collect"}
                    </button>

                    <button 
                      onClick={() => {
                        setAiPrompt(lang === "ar"
                          ? "سكربت تامبرمونكي يقوم بتجاوز عدادات الانتظار التلقائية للمقاطع بنقرة تلقائية سريعة بدون توقف."
                          : "Tampermonkey userscript that hooks and clicks on skip countdown button panels on websites with randomized timeouts."
                        );
                        setAiLanguage("javascript");
                      }}
                      className="bg-gray-100 hover:bg-gray-200 border border-transparent hover:border-blue-500/10 text-gray-650 hover:text-blue-600 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                    >
                      {lang === "ar" ? "تجاوز عدادي الانتظار (JavaScript)" : "JS Fast Timer Clicker"}
                    </button>

                    <button 
                      onClick={() => {
                        setAiPrompt(lang === "ar"
                          ? "برنامج بايثون يتتبع مكان نقرات الماوس ويقوم بضغط الزر الأيسر بمعدل مرتفع مع مفتاح تشغيل وإيقاف سريع بقفل تلقائي."
                          : "Python coordinate mouse click multiplier program with custom delay and Hotkey (Esc to stop, Shift+S to start clicking)."
                        );
                        setAiLanguage("python");
                      }}
                      className="bg-gray-100 hover:bg-gray-200 border border-transparent hover:border-blue-500/10 text-gray-650 hover:text-blue-600 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                    >
                      {lang === "ar" ? "أوتو كليكر خارق (Python)" : "Python Coords Clicker"}
                    </button>
                  </div>
                </div>

                {/* Fire Generation Button */}
                <div className="pt-2 flex justify-end">
                  <button 
                    disabled={aiGenerating || !aiPrompt.trim()}
                    onClick={runCodeGenerator}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 font-bold cursor-pointer text-white px-8 py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-sm active:scale-95 disabled:cursor-not-allowed"
                  >
                    {aiGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                        <span>{t.generating}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 text-yellow-400" />
                        <span>{t.generateBtn}</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

            </div>

            {/* Response Area dynamically mounted */}
            <AnimatePresence>
              {(aiOutputCode || aiGenerating) && (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="space-y-6"
                >
                  
                  {/* Generated Code card outline */}
                  <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                    
                    <div className="bg-gray-50 px-5 py-4 border-b border-gray-200 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-blue-600 rounded-full animate-pulse" />
                        <h4 className="text-sm font-sans font-bold text-gray-800 uppercase tracking-wider">
                          GENERATED {aiLanguage.toUpperCase()} CODE
                        </h4>
                      </div>

                      {aiOutputCode && (
                        <button 
                          onClick={() => handleCopyCode(aiOutputCode, "ai-output")}
                          className="flex items-center gap-2 bg-white hover:bg-gray-100 text-xs font-bold text-blue-600 hover:text-blue-700 px-3.5 py-2 rounded-xl border border-gray-200 shadow-sm cursor-pointer transition-all"
                        >
                          {copiedId === "ai-output" ? (
                            <>
                              <Check className="w-4 h-4 text-green-600" />
                              <span className="text-green-600">{t.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 text-blue-600" />
                              <span>{t.copyCode}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="p-4 overflow-x-auto bg-gray-50 border-t border-gray-100">
                      {aiGenerating ? (
                        <div className="flex flex-col items-center justify-center py-16 gap-3">
                          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                          <p className="text-xs font-mono text-gray-500 tracking-wider font-semibold">Compiling code matrix lines...</p>
                        </div>
                      ) : (
                        <pre className="font-mono text-xs sm:text-sm text-gray-800 p-2 border-l-2 border-blue-600 leading-relaxed text-left" dir="ltr">
                          <code>{aiOutputCode}</code>
                        </pre>
                      )}
                    </div>

                  </div>

                  {/* Operation rules / explain directions panel */}
                  {aiOutputInstructions && !aiGenerating && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
                    >
                      <h4 className="text-sm font-sans font-bold text-gray-950 mb-3 flex items-center gap-2 uppercase tracking-wide border-b border-gray-100 pb-2">
                        <CornerDownRight className="w-4 h-4 text-blue-600" />
                        <span>{t.aiOptimization}</span>
                      </h4>

                      <div className={`text-xs sm:text-sm text-gray-600 leading-relaxed space-y-4 font-semibold whitespace-pre-wrap ${lang === "ar" ? "text-right" : "text-left"}`}>
                        {aiOutputInstructions}
                      </div>
                    </motion.div>
                  )}

                </motion.div>
              )}
            </AnimatePresence>

          </div>
        )}

        {/* Tab 3: Publish new script form */}
        {activeTab === "publish" && (
          <div className="max-w-3xl mx-auto">
            
            <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              
              <h2 className={`text-xl font-bold text-gray-900 mb-2 ${lang === "ar" ? "text-right" : "text-left"}`}>
                {t.publishTitle}
              </h2>
              <p className={`text-xs sm:text-sm text-gray-500 mb-8 ${lang === "ar" ? "text-right" : "text-left"}`}>
                {t.publishDesc}
              </p>

              {/* Form elements */}
              <form onSubmit={handlePublishSubmit} className="space-y-6">
                
                {/* Visual grid grouping inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* Script name title */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">{t.inputTitle} <span className="text-rose-500">*</span></label>
                    <input 
                      type="text" 
                      required
                      value={publishForm.title}
                      onChange={(e) => setPublishForm({...publishForm, title: e.target.value})}
                      placeholder="e.g., Blox Fruits Instant Auto-Collect"
                      className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 rounded-xl py-3 px-4 text-sm text-gray-800 font-medium outline-none transition-all placeholder:text-gray-400"
                    />
                  </div>

                  {/* Script developer name */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">{t.inputAuthor}</label>
                    <input 
                      type="text" 
                      value={publishForm.author}
                      onChange={(e) => setPublishForm({...publishForm, author: e.target.value})}
                      placeholder="e.g., NeoScripter"
                      className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 rounded-xl py-3 px-4 text-sm text-gray-800 font-medium outline-none transition-all placeholder:text-gray-400"
                    />
                  </div>

                  {/* Program scripting language selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">{t.inputLanguage} <span className="text-rose-500">*</span></label>
                    <select 
                      value={publishForm.language}
                      onChange={(e) => setPublishForm({...publishForm, language: e.target.value as ScriptLanguage})}
                      className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 font-semibold rounded-xl py-3 px-4 text-sm text-gray-750 outline-none transition-all"
                    >
                      <option value="lua">Lua</option>
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="bash">Bash File</option>
                    </select>
                  </div>

                  {/* Platform game details selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">{t.inputCategory} <span className="text-rose-500">*</span></label>
                    <select 
                      value={publishForm.category}
                      onChange={(e) => setPublishForm({...publishForm, category: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 font-semibold rounded-xl py-3 px-4 text-sm text-gray-750 outline-none transition-all"
                    >
                      <option value="Blox Fruits">Blox Fruits (Roblox)</option>
                      <option value="Pet Simulator 99">Pet Simulator 99 (Roblox)</option>
                      <option value="General Roblox">General Roblox Hubs</option>
                      <option value="Web Utility">Web Utility Extension</option>
                      <option value="Automation">OS Macros / Automation</option>
                      <option value="custom">-- Custom Other Category --</option>
                    </select>

                    {publishForm.category === "custom" && (
                      <input 
                        type="text" 
                        required
                        value={publishForm.customCategory}
                        onChange={(e) => setPublishForm({...publishForm, customCategory: e.target.value})}
                        placeholder="Write Custom Category..."
                        className="w-full bg-gray-50 border border-blue-500/30 rounded-xl py-2.5 px-4 text-xs text-gray-800 font-medium outline-none mt-2"
                      />
                    )}
                  </div>

                </div>

                {/* Description details input */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">
                    {lang === "ar" ? "الوصف والتفاصيل" : "Detailed Description"} <span className="text-rose-500">*</span>
                  </label>
                  <textarea 
                    required
                    value={publishForm.description}
                    onChange={(e) => setPublishForm({...publishForm, description: e.target.value})}
                    rows={3}
                    placeholder="Provide details about what it auto farms, bypass mechanisms, features, compatibility, etc."
                    className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 rounded-xl p-4 text-sm text-gray-800 font-medium outline-none transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Specific executors software compatibility */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">{t.inputRequirement}</label>
                  <input 
                    type="text" 
                    value={publishForm.requirement}
                    onChange={(e) => setPublishForm({...publishForm, requirement: e.target.value})}
                    placeholder="e.g., Delta Executor (Mobile), Synapse Z (PC), Tampermonkey Extension (Chrome)"
                    className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 rounded-xl py-3 px-4 text-sm text-gray-800 font-medium outline-none transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Specific feature comma separated list */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1.5">{t.inputFeatures}</label>
                  <input 
                    type="text" 
                    value={publishForm.features}
                    onChange={(e) => setPublishForm({...publishForm, features: e.target.value})}
                    placeholder="e.g., Auto Quest, Fast Teleport, No-clip, ESP Players"
                    className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-blue-500 rounded-xl py-3 px-4 text-sm text-gray-800 font-medium outline-none transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Platform support Toggles */}
                <div>
                  <span className="block text-xs font-bold text-gray-650 uppercase mb-2">{t.platformLabel}</span>
                  <div className="flex flex-wrap items-center gap-6 text-sm">
                    
                    <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                      <input 
                        type="checkbox" 
                        checked={publishForm.platformPC} 
                        onChange={(e) => setPublishForm({...publishForm, platformPC: e.target.checked})}
                        className="rounded bg-gray-50 border-gray-300 text-blue-600 focus:ring-blue-500/50 w-4 h-4 cursor-pointer"
                      />
                      <span>PC Support</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                      <input 
                        type="checkbox" 
                        checked={publishForm.platformMobile} 
                        onChange={(e) => setPublishForm({...publishForm, platformMobile: e.target.checked})}
                        className="rounded bg-gray-50 border-gray-300 text-blue-600 focus:ring-blue-500/50 w-4 h-4 cursor-pointer"
                      />
                      <span>Mobile Support</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-gray-700 font-medium">
                      <input 
                        type="checkbox" 
                        checked={publishForm.platformBrowser} 
                        onChange={(e) => setPublishForm({...publishForm, platformBrowser: e.target.checked})}
                        className="rounded bg-gray-50 border-gray-300 text-blue-600 focus:ring-blue-500/50 w-4 h-4 cursor-pointer"
                      />
                      <span>Browser / Web Tool</span>
                    </label>

                  </div>
                </div>

                {/* Code body scripts input */}
                <div>
                  <label className="block text-xs font-bold text-gray-650 uppercase mb-1.5">{lang === "ar" ? "الكود البرمجي البرمجي" : "Code Script Snippet"} <span className="text-rose-500">*</span></label>
                  <textarea 
                    required
                    value={publishForm.code}
                    onChange={(e) => setPublishForm({...publishForm, code: e.target.value})}
                    rows={8}
                    className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 rounded-xl p-4 font-mono text-xs text-gray-800 outline-none leading-relaxed text-left"
                    placeholder={t.inputCode}
                    dir="ltr"
                  />
                </div>

                {/* Submit button line */}
                <div className="pt-4 border-t border-gray-150 flex justify-end">
                  <button 
                    type="submit"
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 font-bold text-white px-8 py-3.5 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <PlusCircle className="w-5 h-5 text-white" />
                    <span>{t.buttonPublish}</span>
                  </button>
                </div>

              </form>

            </div>

          </div>
        )}

      </main>

      {/* Detail view Modal - Dialog Box popup */}
      <AnimatePresence>
        {selectedScript && (
          <div className="fixed inset-0 z-40 overflow-y-auto bg-gray-900/40 backdrop-blur-sm flex items-center justify-center p-4">
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white border border-gray-200 w-full max-w-4xl rounded-3xl overflow-hidden shadow-xl relative"
            >
              
              {/* Header inside popup details */}
              <div className="bg-gray-50 px-6 py-5 border-b border-gray-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100">
                    <Code className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 line-clamp-1">
                      {selectedScript.title}
                    </h3>
                    <p className="text-xs font-mono text-gray-500 mt-0.5 flex items-center gap-2 font-semibold">
                      <span>{t.authorName}: {selectedScript.author}</span>
                      <span>•</span>
                      <span className="uppercase text-blue-600 font-bold">{selectedScript.language}</span>
                    </p>
                  </div>
                </div>

                {/* Exit button popup */}
                <button 
                  onClick={() => {
                    setSelectedScript(null);
                    setExplainerAudit(null);
                    setExplainerLoading(false);
                  }}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full p-2 cursor-pointer transition-all duration-150 shrink-0 shadow-sm"
                >
                  <ArrowLeft className="w-5 h-5 rotate-180" />
                </button>
              </div>

              {/* Scrollable details Body content */}
              <div className="p-6 overflow-y-auto max-h-[75vh] grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left Side: General description, features, requirement */}
                <div className="lg:col-span-12 space-y-6">
                  
                  {/* Detailed Description */}
                  <div>
                    <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">Description</span>
                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line font-medium">
                      {selectedScript.description}
                    </p>
                  </div>

                  {/* Requirements & Info line */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 border border-gray-200/80 p-4 rounded-2xl">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">Executor Requirements</span>
                      <span className="text-xs font-bold text-amber-700 flex items-center gap-1 mt-0.5">
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{selectedScript.requirement || "Any compatible executor program"}</span>
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-1">Supported Devices</span>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        {selectedScript.platform.map(p => (
                          <span key={p} className="text-[10px] font-mono text-gray-650 bg-white px-2.5 py-1 rounded-lg border border-gray-200 font-bold shadow-xs">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Features Bullet details */}
                  {selectedScript.features && selectedScript.features.length > 0 && (
                    <div>
                      <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2">{t.featuresLabel}</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700 font-medium">
                        {selectedScript.features.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2 bg-gray-50 border border-gray-200/50 p-2.5 rounded-xl">
                            <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 animate-pulse" />
                            <span className="truncate">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Copy code container blocks */}
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">Source Script / Executable Loader</span>
                      
                      <button 
                        onClick={() => handleCopyCode(selectedScript.code, selectedScript.id)}
                        className="bg-blue-50 hover:bg-blue-600 text-xs font-bold text-blue-600 hover:text-white border border-blue-100 hover:border-transparent py-1.5 px-3.5 rounded-xl cursor-pointer transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        {copiedId === selectedScript.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-600" />
                            <span className="text-green-600">{t.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.copyCode}</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 overflow-x-auto relative group">
                      <pre className="font-mono text-xs text-gray-800 select-all leading-relaxed p-2 max-h-60 overflow-y-auto text-left" dir="ltr">
                        <code>{selectedScript.code}</code>
                      </pre>
                    </div>
                  </div>

                  {/* Section: Gemini explainer */}
                  <div className="pt-4 border-t border-gray-150">
                    
                    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 relative overflow-hidden shadow-xs">
                      
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                        <div className="flex items-start gap-3">
                          <Cpu className="w-6 h-6 text-blue-600 shrink-0 mt-0.5 sm:mt-0" />
                          <div className={lang === "ar" ? "text-right" : "text-left"}>
                            <h4 className="text-sm font-bold text-gray-950">{t.aiExplainer}</h4>
                            <p className="text-xs text-gray-500 max-w-md leading-relaxed mt-1 font-medium">
                              {t.aiExplainHero}
                            </p>
                          </div>
                        </div>

                        <button 
                          onClick={runCodeExplainer}
                          disabled={explainerLoading}
                          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-200 disabled:text-gray-400 text-xs font-bold py-2.5 px-5 rounded-xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:cursor-not-allowed"
                        >
                          {explainerLoading ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin text-white" />
                              <span>{lang === "ar" ? "جاري الفحص..." : "Auditing..."}</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4 text-yellow-400" />
                              <span>{t.runAudit}</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* AI Audit loading loader display */}
                      {explainerLoading && (
                        <div className="mt-5 bg-white border border-gray-200 rounded-xl p-6 text-center space-y-3 shadow-sm">
                          <div className="inline-flex items-center justify-center">
                            <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-ping absolute" />
                            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                          </div>
                          <p className="text-xs font-mono text-blue-600 font-bold animate-pulse">{loadingStepText}</p>
                        </div>
                      )}

                      {/* Explainer markdown results panel display */}
                      {explainerAudit && !explainerLoading && (
                        <div className="mt-5 bg-white border border-gray-200 rounded-xl p-5 overflow-hidden shadow-xs">
                          <div className="flex items-center gap-2 mb-3 border-b border-gray-100 pb-2">
                            <ShieldCheck className="w-4 h-4 text-green-600" />
                            <span className="text-xs font-mono text-green-700 font-bold tracking-wider">SECURE AUDIT DISCLOSURE REPORT COMPLETE</span>
                          </div>

                          <div className={`text-xs sm:text-sm text-gray-700 leading-relaxed font-semibold whitespace-pre-wrap space-y-4 max-h-[400px] overflow-y-auto pr-2 ${lang === "ar" ? "text-right" : "text-left"}`}>
                            {explainerAudit}
                          </div>
                        </div>
                      )}

                    </div>

                  </div>

                </div>

              </div>

              {/* Close Bottom Area bar */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                
                {/* Visual Like Upvote indicator inside details popup */}
                <button 
                  onClick={() => handleLike(selectedScript.id)}
                  className="flex items-center gap-2 bg-white hover:bg-gray-100 border border-gray-200 hover:border-blue-500/30 text-xs font-bold text-gray-700 px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  <ThumbsUp className="w-4 h-4 text-blue-600" />
                  <span>{selectedScript.likes} upvotes</span>
                </button>

                <button 
                  onClick={() => {
                    setSelectedScript(null);
                    setExplainerAudit(null);
                    setExplainerLoading(false);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white px-6 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
                >
                  {lang === "ar" ? "إغلاق" : "Close"}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
