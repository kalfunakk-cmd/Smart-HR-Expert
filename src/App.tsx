import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  MessageSquare, 
  BookOpen, 
  FileText, 
  GraduationCap, 
  HelpCircle, 
  Search, 
  Mic, 
  Paperclip, 
  Send, 
  ChevronLeft, 
  LayoutDashboard,
  User,
  Settings,
  ArrowRight,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Plus,
  Volume2,
  Copy,
  Check,
  Loader2
} from 'lucide-react';
import { Screen, Message, Character, HRCategory } from './types';
import { generateHRResponse, analyzeDocument, textToSpeech } from './services/gemini';

// --- Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 gradient-bg flex flex-col items-center justify-center text-white">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [0.5, 1.1, 1], opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-white/20 p-8 rounded-full backdrop-blur-xl mb-6"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Brain size={80} className="text-white" />
        </motion.div>
      </motion.div>
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-4xl font-bold mb-2 arabic-text"
      >
        الخبير الذكي
      </motion.h1>
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-white/80 arabic-text"
      >
        مساعدك الذكي لاستفسارات الموارد البشرية
      </motion.p>
    </div>
  );
};

const WelcomeScreen = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md"
      >
        <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-200">
          <Brain size={48} className="text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4 arabic-text">مرحباً بك في الخبير الذكي</h2>
        <p className="text-slate-600 mb-10 leading-relaxed arabic-text">
          منصة ذكاء اصطناعي لمساعدتك في فهم سياسات وإجراءات الموارد البشرية بسرعة ووضوح.
        </p>
        <div className="space-y-4 w-full">
          <button 
            onClick={onStart}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 arabic-text"
          >
            ابدأ الآن
          </button>
          <button className="w-full py-4 bg-white text-blue-600 border border-blue-100 rounded-2xl font-semibold text-lg hover:bg-blue-50 transition-all arabic-text">
            تعرف على التطبيق
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const HomeScreen = ({ 
  onNavigate, 
  character, 
  setCharacter 
}: { 
  onNavigate: (s: Screen) => void, 
  character: Character, 
  setCharacter: (c: Character) => void 
}) => {
  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="p-6 pt-12 flex items-center justify-between">
        <div>
          <p className="text-slate-500 arabic-text">مرحباً</p>
          <h3 className="text-2xl font-bold text-slate-900 arabic-text">كيف يمكنني مساعدتك اليوم؟</h3>
        </div>
        <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
          <img 
            src={`https://api.dicebear.com/7.x/bottts/svg?seed=${character === 'expert' ? 'expert' : 'consultant'}`} 
            alt="AI Avatar" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main Actions Grid */}
      <div className="px-6 grid grid-cols-2 gap-4 mb-8">
        <button 
          onClick={() => onNavigate('chat')}
          className="p-6 bg-blue-600 text-white rounded-3xl flex flex-col items-start gap-4 shadow-xl shadow-blue-100 group active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <MessageSquare size={28} />
          </div>
          <div className="text-right">
            <h4 className="text-xl font-bold arabic-text">الدردشة</h4>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('call')}
          className="p-6 bg-emerald-600 text-white rounded-3xl flex flex-col items-start gap-4 shadow-xl shadow-emerald-100 group active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Mic size={28} />
          </div>
          <div className="text-right">
            <h4 className="text-xl font-bold arabic-text">اتصال هاتفي</h4>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('guide')}
          className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95"
        >
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <BookOpen size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">دليل الموظف</h4>
        </button>

        <button 
          onClick={() => onNavigate('search')}
          className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95"
        >
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <FileText size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">السياسات</h4>
        </button>

        <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95">
          <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
            <GraduationCap size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">التدريب</h4>
        </button>

        <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95">
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <HelpCircle size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">الأسئلة الشائعة</h4>
        </button>
      </div>

      {/* Character Selection */}
      <div className="px-6">
        <h4 className="text-lg font-bold text-slate-800 mb-4 arabic-text">اختر الشخصية</h4>
        <div className="flex gap-4">
          <button 
            onClick={() => setCharacter('expert')}
            className={`flex-1 p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${character === 'expert' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'}`}
          >
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=expert" alt="Expert" />
            </div>
            <span className={`font-bold arabic-text ${character === 'expert' ? 'text-blue-700' : 'text-slate-600'}`}>الخبير</span>
          </button>
          <button 
            onClick={() => setCharacter('consultant')}
            className={`flex-1 p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${character === 'consultant' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'}`}
          >
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=consultant" alt="Consultant" />
            </div>
            <span className={`font-bold arabic-text ${character === 'consultant' ? 'text-blue-700' : 'text-slate-600'}`}>المستشار</span>
          </button>
        </div>
      </div>

      {/* Bottom Nav Mock */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-4 flex justify-around items-center">
        <button className="text-blue-600 flex flex-col items-center gap-1">
          <Brain size={24} />
          <span className="text-[10px] font-bold arabic-text">الرئيسية</span>
        </button>
        <button onClick={() => onNavigate('dashboard')} className="text-slate-400 flex flex-col items-center gap-1">
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold arabic-text">الإحصائيات</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <User size={24} />
          <span className="text-[10px] font-bold arabic-text">حسابي</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <Settings size={24} />
          <span className="text-[10px] font-bold arabic-text">الإعدادات</span>
        </button>
      </div>
    </div>
  );
};

const ChatScreen = ({ onBack, character }: { onBack: () => void, character: Character }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: `مرحباً بك! أنا ${character === 'expert' ? 'الخبير' : 'المستشار'}، كيف يمكنني مساعدتك في شؤون الموارد البشرية اليوم؟`, sender: 'ai', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFile, setAttachedFile] = useState<{ name: string, base64: string, mimeType: string } | null>(null);
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'ar-SA';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        setInput(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('عذراً، متصفحك لا يدعم ميزة التعرف على الكلام.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatus('جاري رفع الملف...');
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      setAttachedFile({
        name: file.name,
        base64,
        mimeType: file.type
      });
      setStatus(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSend = async () => {
    if (!input.trim() && !attachedFile) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const textToSend = attachedFile ? `${input} [المرفق: ${attachedFile.name}]` : input;
    const userMsg: Message = { id: Date.now().toString(), text: textToSend, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    
    const currentInput = input;
    const currentFile = attachedFile;
    
    setInput('');
    setAttachedFile(null);
    setIsTyping(true);

    try {
      let responseText = '';
      if (currentFile) {
        setStatus('جاري تحليل المستند...');
        responseText = await analyzeDocument(currentFile.base64, currentFile.mimeType, currentInput || "قم بتحليل هذا المستند", character) || '';
      } else {
        setStatus('جاري التفكير...');
        responseText = await generateHRResponse(currentInput, character) || '';
      }
      
      const aiMsg: Message = { id: (Date.now() + 1).toString(), text: responseText || 'عذراً، حدث خطأ ما.', sender: 'ai', timestamp: new Date() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = { id: (Date.now() + 1).toString(), text: 'عذراً، حدث خطأ في معالجة طلبك. يرجى المحاولة مرة أخرى.', sender: 'ai', timestamp: new Date() };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
      setStatus(null);
    }
  };

  const copyToClipboard = (text: string, msgId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(msgId);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const playTTS = async (text: string, msgId: string) => {
    if (playingMessageId === msgId) {
      if (audioRef.current) {
        audioRef.current.pause();
        setPlayingMessageId(null);
      }
      return;
    }

    setPlayingMessageId(msgId);
    const audioUrl = await textToSpeech(text, character === 'expert' ? 'Kore' : 'Zephyr');
    if (audioUrl) {
      const audio = audioRef.current || new Audio();
      audio.src = audioUrl;
      audioRef.current = audio;
      
      audio.onended = () => setPlayingMessageId(null);
      audio.onerror = () => setPlayingMessageId(null);
      
      audio.play();
    } else {
      setPlayingMessageId(null);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <div className="p-4 pt-12 bg-white border-b border-slate-100 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-50 rounded-full transition-all">
          <ChevronLeft size={24} />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full overflow-hidden">
            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${character}`} alt="Avatar" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 arabic-text">{character === 'expert' ? 'الخبير الذكي' : 'المستشار الذكي'}</h4>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs text-slate-500 arabic-text">متصل الآن</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`relative group max-w-[80%] p-4 rounded-3xl shadow-sm arabic-text ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
            
            {msg.sender === 'ai' && (
              <div className="flex flex-col gap-1">
                <button 
                  onClick={() => playTTS(msg.text, msg.id)}
                  className={`p-2 rounded-full shadow-sm transition-all border active:scale-90 flex-shrink-0 ${
                    playingMessageId === msg.id 
                      ? 'bg-blue-600 text-white border-blue-600' 
                      : 'bg-white text-slate-400 border-slate-100 hover:text-blue-600 hover:border-blue-100'
                  }`}
                  title={playingMessageId === msg.id ? "إيقاف" : "استمع للرد"}
                >
                  {playingMessageId === msg.id ? (
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      <Volume2 size={16} />
                    </motion.div>
                  ) : (
                    <Volume2 size={16} />
                  )}
                </button>
                <button 
                  onClick={() => copyToClipboard(msg.text, msg.id)}
                  className={`p-2 rounded-full shadow-sm transition-all border active:scale-90 flex-shrink-0 ${
                    copiedMessageId === msg.id 
                      ? 'bg-green-500 text-white border-green-500' 
                      : 'bg-white text-slate-400 border-slate-100 hover:text-green-600 hover:border-green-100'
                  }`}
                  title="نسخ النص"
                >
                  {copiedMessageId === msg.id ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            )}
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 p-4 rounded-3xl rounded-tl-none flex gap-1 shadow-sm">
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2 h-2 bg-blue-600 rounded-full" />
            </div>
          </div>
        )}
      </div>

      {/* Status Indicator */}
      <AnimatePresence>
        {status && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="px-4 py-2 bg-blue-50/50 border-t border-blue-100 flex items-center gap-2"
          >
            <Loader2 size={14} className="animate-spin text-blue-600" />
            <span className="text-xs text-blue-600 font-medium arabic-text">{status}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100 pb-8">
        {attachedFile && (
          <div className="mb-2 p-2 bg-blue-50 rounded-xl flex items-center justify-between border border-blue-100">
            <div className="flex items-center gap-2 overflow-hidden">
              <FileText size={16} className="text-blue-600 flex-shrink-0" />
              <span className="text-xs text-blue-700 truncate">{attachedFile.name}</span>
            </div>
            <button onClick={() => setAttachedFile(null)} className="text-blue-400 hover:text-blue-600">
              <X size={16} />
            </button>
          </div>
        )}
        <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept=".pdf,.doc,.docx,.txt,image/*"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-400 hover:text-blue-600 transition-all"
          >
            <Paperclip size={20} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "جاري الاستماع..." : "اكتب سؤالك هنا..."}
              className={`w-full bg-transparent border-none focus:ring-0 text-slate-800 arabic-text p-2 transition-all ${isListening ? 'placeholder-red-400' : ''}`}
            />
            {isListening && (
              <div className="absolute left-2 top-1/2 -translate-y-1/2 flex gap-0.5 items-center pr-2">
                <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-red-500 rounded-full" />
                <motion.div animate={{ height: [8, 16, 8] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-0.5 bg-red-500 rounded-full" />
                <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-0.5 bg-red-500 rounded-full" />
              </div>
            )}
          </div>
          <button 
            onClick={toggleVoiceInput}
            className={`p-2 transition-all ${isListening ? 'text-red-500 animate-pulse' : 'text-slate-400 hover:text-blue-600'}`}
          >
            <Mic size={20} />
          </button>
          <button 
            onClick={handleSend}
            className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all active:scale-90"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const SearchScreen = ({ onBack }: { onBack: () => void }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const suggestions = ['الإجازات', 'التقييم السنوي', 'الترقيات', 'التدريب'];

  useEffect(() => {
    if (query) {
      setIsSearching(true);
      const timer = setTimeout(() => setIsSearching(false), 800);
      return () => clearTimeout(timer);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 pt-12">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white rounded-full transition-all">
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-2xl font-bold text-slate-900 arabic-text">البحث الذكي</h3>
      </div>

      <div className="relative mb-8">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث في سياسات الموارد البشرية..."
          className="w-full py-4 pr-12 pl-4 bg-white border border-slate-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent arabic-text"
        />
      </div>

      <div className="mb-8">
        <h4 className="text-slate-500 mb-4 arabic-text">اقتراحات البحث:</h4>
        <div className="flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button 
              key={s} 
              onClick={() => setQuery(s)}
              className="px-4 py-2 bg-white border border-slate-100 rounded-full text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all arabic-text"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isSearching ? (
          <motion.div 
            key="searching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12 gap-4"
          >
            <div className="flex gap-1">
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-blue-600 rounded-full" />
            </div>
            <p className="text-slate-400 text-sm arabic-text">جاري البحث في قاعدة المعرفة...</p>
          </motion.div>
        ) : query && (
          <motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center border border-blue-200">
                  <Brain size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 arabic-text">نتيجة البحث</h4>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Verified Policy</span>
                </div>
              </div>
              <span className="text-xs text-slate-400 font-mono">ID: HR-2024-{Math.floor(Math.random() * 900) + 100}</span>
            </div>
            <p className="text-slate-600 mb-6 leading-relaxed arabic-text">
              تخضع سياسة <span className="font-bold text-blue-600">{query}</span> لأحدث اللوائح المعتمدة في دليل الموارد البشرية لعام 2024. تهدف هذه السياسة إلى ضمان حقوق الموظف وتنظيم سير العمل بكفاءة عالية وفق المعايير العالمية.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-500 arabic-text">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>تم التحديث في: 15 يناير 2024</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 arabic-text">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>معتمد من الإدارة العليا</span>
              </div>
            </div>
            <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-95 arabic-text">
              تحميل المستند الكامل (PDF)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const GuideScreen = ({ onBack }: { onBack: () => void }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const categories: HRCategory[] = [
    { id: '1', title: 'الإجازات', icon: '🌴', color: 'bg-orange-100 text-orange-600', description: 'كل ما يتعلق بأنواع الإجازات السنوية والمرضية والاضطرارية.', procedures: ['طلب إجازة عبر النظام', 'اعتماد المدير المباشر'], forms: ['نموذج طلب إجازة', 'نموذج عودة من إجازة'], status: 'updated' },
    { id: '2', title: 'الحضور والانصراف', icon: '⏱️', color: 'bg-blue-100 text-blue-600', description: 'ساعات العمل الرسمية، سياسة التأخير، والعمل الإضافي.', procedures: ['تسجيل البصمة', 'طلب استئذان'], forms: ['نموذج عمل إضافي'] },
    { id: '3', title: 'التقييم الوظيفي', icon: '🏆', color: 'bg-yellow-100 text-yellow-700', description: 'معايير تقييم الأداء السنوي ونظام المكافآت المرتبط به.', procedures: ['التقييم الذاتي', 'مقابلة الأداء'], forms: ['نموذج تقييم الأداء'] },
    { id: '4', title: 'الترقيات', icon: '🚀', color: 'bg-purple-100 text-purple-600', description: 'شروط الاستحقاق للترقية والمسار الوظيفي للموظف.', procedures: ['التقديم على ترقية', 'اختبارات الكفاءة'], forms: ['طلب ترقية'] },
    { id: '5', title: 'الرواتب والبدلات', icon: '💵', color: 'bg-green-100 text-green-600', description: 'تفاصيل الراتب الأساسي، البدلات، والاقتطاعات القانونية.', procedures: ['كشف الراتب الشهري', 'تحديث البيانات البنكية'], forms: ['طلب شهادة راتب'] },
    { id: '6', title: 'التدريب والتطوير', icon: '📚', color: 'bg-indigo-100 text-indigo-600', description: 'البرامج التدريبية المتاحة وخطط التطوير المهني.', procedures: ['التسجيل في دورة', 'تقييم التدريب'], forms: ['طلب تدريب خارجي'] },
    { id: '7', title: 'التأمين الصحي', icon: '🩺', color: 'bg-red-100 text-red-600', description: 'سياسة التأمين الصحي للموظفين وعائلاتهم.', procedures: ['إضافة تابع', 'طلب استرداد مالي'], forms: ['نموذج مطالبة طبية'], status: 'new' },
    { id: '8', title: 'سياسات العمل', icon: '📜', color: 'bg-slate-100 text-slate-600', description: 'سياسة العمل عن بعد، العمل المرن، وقواعد السلوك الوظيفي.', procedures: ['طلب عمل عن بعد', 'تحديث بيانات السكن'], forms: ['تعهد السلوك الوظيفي'] },
    { id: '9', title: 'مبادئ السلوك الوظيفي', icon: '🛡️', color: 'bg-cyan-100 text-cyan-600', description: 'مبادئ وقواعد السلوك المهني لموظفي جمارك دبي.', procedures: ['الالتزام بالزي الرسمي', 'تضارب المصالح'], forms: ['تعهد السرية'], status: 'new' },
  ];

  const filteredCategories = categories.filter(cat => 
    cat.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 pt-12 pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white rounded-full transition-all">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h3 className="text-2xl font-bold text-slate-900 arabic-text">مكتبة السياسات</h3>
          <p className="text-slate-500 text-sm arabic-text">قاعدة معرفة الموارد البشرية</p>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ابحث في الفئات..."
          className="w-full py-3 pr-12 pl-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent arabic-text"
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredCategories.map((cat) => (
          <motion.div 
            key={cat.id}
            whileHover={{ scale: 1.01 }}
            className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4 relative overflow-hidden"
          >
            {cat.status === 'new' && (
              <div className="absolute top-0 left-0 bg-green-500 text-white text-[10px] px-3 py-1 rounded-br-2xl font-bold arabic-text shadow-sm">جديد</div>
            )}
            {cat.status === 'updated' && (
              <div className="absolute top-0 left-0 bg-blue-500 text-white text-[10px] px-3 py-1 rounded-br-2xl font-bold arabic-text shadow-sm">محدث</div>
            )}
            <div className={`text-3xl p-4 rounded-2xl flex-shrink-0 shadow-inner ${cat.color}`}>
              {cat.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-bold text-slate-800 mb-1 arabic-text truncate">{cat.title}</h4>
              <p className="text-slate-500 text-sm mb-4 arabic-text leading-relaxed line-clamp-2">{cat.description}</p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold arabic-text hover:bg-blue-100 transition-colors">الإجراءات</button>
                <button className="px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold arabic-text hover:bg-slate-100 transition-colors">النماذج</button>
              </div>
            </div>
          </motion.div>
        ))}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 arabic-text">لا توجد نتائج تطابق بحثك</p>
          </div>
        )}
      </div>
    </div>
  );
};

const DashboardScreen = ({ onBack, onNavigate }: { onBack: () => void, onNavigate: (s: Screen) => void }) => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  if (!stats) return <div className="p-12 text-center arabic-text">جاري التحميل...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-6 pt-12 pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white rounded-full transition-all">
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-2xl font-bold text-slate-900 arabic-text">لوحة التحكم</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <MessageSquare size={18} />
            <span className="text-xs font-bold arabic-text">الاستفسارات اليومية</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{stats.dailyQueries}</div>
          <div className="text-xs text-green-500 mt-1 flex items-center gap-1">
            <TrendingUp size={12} />
            <span>+12% عن أمس</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-600 mb-2">
            <Users size={18} />
            <span className="text-xs font-bold arabic-text">رضا الموظفين</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">%{stats.satisfaction}</div>
          <div className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
            <CheckCircle2 size={12} />
            <span>ممتاز</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-3xl text-white mb-8">
        <h4 className="font-bold mb-4 arabic-text text-blue-400">حالة النظام المؤسسي</h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 arabic-text">Vector Database</span>
            <span className="text-xs font-bold text-green-400">Active (1,240 Docs)</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-green-400 h-full w-[85%]"></div>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-xs text-slate-400 arabic-text">LLM Engine (Gemini)</span>
            <span className="text-xs font-bold text-blue-400">Connected</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 arabic-text">Knowledge Base</span>
            <span className="text-xs font-bold text-blue-400">Synced (2m ago)</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-8">
        <h4 className="font-bold text-slate-800 mb-4 arabic-text">أكثر الأسئلة تكراراً</h4>
        <div className="space-y-3">
          {stats.topQuestions.map((q: string, i: number) => (
            <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-sm text-slate-700 arabic-text">{q}</span>
              <span className="text-xs font-bold text-blue-600">#{i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-blue-100 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Brain size={24} />
          <h4 className="font-bold arabic-text">مقترحات الذكاء الاصطناعي</h4>
        </div>
        <div className="space-y-4">
          {stats.aiSuggestions.map((s: string, i: number) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Plus size={14} />
              </div>
              <p className="text-sm text-white/90 arabic-text">{s}</p>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={() => onNavigate('architecture')}
        className="w-full p-6 bg-slate-900 text-white rounded-3xl flex items-center justify-between shadow-xl shadow-slate-200 group active:scale-95 transition-all"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center">
            <Settings size={24} />
          </div>
          <div className="text-right">
            <h4 className="font-bold arabic-text">بنية النظام</h4>
            <p className="text-slate-400 text-xs arabic-text">Enterprise AI Architecture</p>
          </div>
        </div>
        <ArrowRight size={20} className="text-slate-500 group-hover:text-white transition-colors" />
      </button>
    </div>
  );
};

// --- Main App ---

const VoiceCallScreen = ({ onBack, character }: { onBack: () => void, character: Character }) => {
  const [status, setStatus] = useState<'idle' | 'calling' | 'connected' | 'listening' | 'speaking'>('calling');
  const [transcript, setTranscript] = useState('جاري الاتصال بالخبير...');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('connected');
      handleAIResponse("مرحباً بك في الخدمة الصوتية للخبير الذكي. كيف يمكنني مساعدتك اليوم؟");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleAIResponse = async (text: string) => {
    setStatus('speaking');
    setTranscript(text);
    const audioUrl = await textToSpeech(text, character === 'expert' ? 'Kore' : 'Zephyr');
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.onended = () => setStatus('listening');
      audio.play();
    } else {
      setStatus('listening');
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex flex-col items-center justify-between p-8 text-white">
      <div className="w-full flex justify-start">
        <button onClick={onBack} className="p-2 bg-white/10 rounded-full">
          <X size={24} />
        </button>
      </div>

      <div className="flex flex-col items-center gap-8">
        <motion.div 
          animate={status === 'speaking' ? { scale: [1, 1.2, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-40 h-40 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/30 shadow-2xl"
        >
          <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center overflow-hidden">
            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${character}`} alt="Avatar" className="w-24 h-24" />
          </div>
        </motion.div>

        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold arabic-text">{character === 'expert' ? 'الخبير الذكي' : 'المستشار الذكي'}</h3>
          <p className="text-white/60 arabic-text">
            {status === 'calling' && 'جاري الاتصال...'}
            {status === 'connected' && 'متصل'}
            {status === 'speaking' && 'يتحدث الآن...'}
            {status === 'listening' && 'بانتظار سؤالك...'}
          </p>
        </div>

        <div className="max-w-xs bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/10 text-center">
          <p className="arabic-text text-lg leading-relaxed">{transcript}</p>
        </div>
      </div>

      <div className="flex gap-8 mb-12">
        <button className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
          <Mic size={28} />
        </button>
        <button onClick={onBack} className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg shadow-red-500/40">
          <X size={28} />
        </button>
      </div>
    </div>
  );
};

const ArchitectureScreen = ({ onBack }: { onBack: () => void }) => {
  const layers = [
    { title: 'User Layer', items: ['الموظفون', 'المديرون', 'إدارة الموارد البشرية'], icon: <Users size={20} /> },
    { title: 'Experience Layer', items: ['تطبيق الهاتف', 'بوابة الويب', 'المساعد الصوتي'], icon: <LayoutDashboard size={20} /> },
    { title: 'API Layer', items: ['API Gateway', 'Microservices', 'Auth Service'], icon: <Settings size={20} /> },
    { title: 'AI Layer', items: ['Gemini LLM', 'NLP Engine', 'Knowledge Retrieval'], icon: <Brain size={20} /> },
    { title: 'Knowledge Base', items: ['دليل السياسات', 'التعاميم', 'الأسئلة الشائعة'], icon: <BookOpen size={20} /> },
    { title: 'Data Layer', items: ['Vector Database', 'PostgreSQL', 'File Storage'], icon: <FileText size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 p-6 pt-12 text-white overflow-y-auto pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-white/10 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-2xl font-bold arabic-text text-blue-400">بنية النظام المؤسسية</h3>
      </div>

      <div className="space-y-6">
        {layers.map((layer, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/30">
                {layer.icon}
              </div>
              <h4 className="font-bold text-lg text-blue-100">{layer.title}</h4>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 ml-5">
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item, j) => (
                  <span key={j} className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-300 arabic-text">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {i < layers.length - 1 && (
              <div className="absolute left-5 top-12 bottom-[-24px] w-0.5 bg-gradient-to-b from-blue-500/50 to-transparent"></div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-blue-600 rounded-3xl shadow-xl shadow-blue-900/20">
        <h4 className="font-bold mb-2 arabic-text">Enterprise RAG</h4>
        <p className="text-sm text-white/80 arabic-text leading-relaxed">
          يستخدم النظام تقنية Retrieval Augmented Generation لربط محرك الذكاء الاصطناعي بقاعدة بيانات السياسات والوثائق المؤسسية لضمان دقة الردود.
        </p>
      </div>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [character, setCharacter] = useState<Character>('expert');

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative overflow-hidden">
      <AnimatePresence mode="wait">
        {screen === 'splash' && (
          <motion.div key="splash" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SplashScreen onComplete={() => setScreen('welcome')} />
          </motion.div>
        )}

        {screen === 'welcome' && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <WelcomeScreen onStart={() => setScreen('home')} />
          </motion.div>
        )}

        {screen === 'home' && (
          <motion.div key="home" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <HomeScreen 
              onNavigate={setScreen} 
              character={character} 
              setCharacter={setCharacter} 
            />
          </motion.div>
        )}

        {screen === 'chat' && (
          <motion.div key="chat" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <ChatScreen onBack={() => setScreen('home')} character={character} />
          </motion.div>
        )}

        {screen === 'search' && (
          <motion.div key="search" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <SearchScreen onBack={() => setScreen('home')} />
          </motion.div>
        )}

        {screen === 'guide' && (
          <motion.div key="guide" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GuideScreen onBack={() => setScreen('home')} />
          </motion.div>
        )}

        {screen === 'dashboard' && (
          <motion.div key="dashboard" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <DashboardScreen onBack={() => setScreen('home')} onNavigate={setScreen} />
          </motion.div>
        )}

        {screen === 'architecture' && (
          <motion.div key="architecture" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <ArchitectureScreen onBack={() => setScreen('dashboard')} />
          </motion.div>
        )}

        {screen === 'call' && (
          <motion.div key="call" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <VoiceCallScreen onBack={() => setScreen('home')} character={character} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
