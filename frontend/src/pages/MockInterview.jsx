import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  Mic, MicOff, Volume2, Sparkles, Send, ShieldAlert, 
  RefreshCw, Award, Play, AlertCircle, Sparkle, List
} from 'lucide-react';

export default function MockInterview() {
  const { user, getToken } = useAuth();
  
  const [role, setRole] = useState('Software Development Engineer (SDE-1)');
  const [type, setType] = useState('Behavioral — HR Round');
  
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Speech states
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  
  // Results states
  const [evaluation, setEvaluation] = useState(null);
  const [tips, setTips] = useState('');
  const [loadingFeedback, setLoadingFeedback] = useState(false);

  // Initialize Speech Recognition on mount
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-IN'; // Set to Indian English for optimal freshness!
      
      rec.onresult = (e) => {
        let transcript = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          transcript += e.results[i][0].transcript;
        }
        setUserAnswer(transcript);
      };
      
      rec.onerror = (err) => {
        console.error("Speech Recognition Error:", err);
        setIsRecording(false);
      };
      
      rec.onend = () => {
        setIsRecording(false);
      };
      
      setRecognition(rec);
    }
  }, []);

  const handleGenerateQuestion = async () => {
    setLoading(true);
    setError('');
    setEvaluation(null);
    setTips('');
    setUserAnswer('');
    
    try {
      const token = await getToken();
      const res = await api.getQuestion(role, type, true, 1, token);
      if (res.success) {
        setQuestion(res.result);
        
        // Verbalize question immediately using Speech Synthesis
        speakText(res.result.question);
      }
    } catch (err) {
      setError(err.message || "Failed to generate interview question.");
    } finally {
      setLoading(false);
    }
  };

  // TTS helper
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // clear queue
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      
      // Select appropriate English voice
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en-US'));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // STT Toggle
  const toggleRecording = () => {
    if (!recognition) {
      setError("Speech recognition is not supported on this browser. Please paste your answer or use Google Chrome.");
      return;
    }
    
    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      setUserAnswer('');
      recognition.start();
      setIsRecording(true);
    }
  };

  const handleEvaluate = async () => {
    if (!userAnswer.trim()) {
      setError("Jawab likho ya speak karke answer record karo pehle.");
      return;
    }
    
    setLoadingFeedback(true);
    setError('');
    
    try {
      const token = await getToken();
      const res = await api.evaluateAnswer(question.question, userAnswer, role, type, token);
      if (res.success) {
        setEvaluation(res.result);
        
        // Save evaluation report in history
        await api.saveReport(
          user.uid,
          'interview',
          `Mock Evaluation: ${question.focus}`,
          {
            question: question.question,
            answer: userAnswer,
            overall_score: res.result.overall_score,
            technical_score: res.result.technical_score,
            communication_score: res.result.communication_score,
            confidence_score: res.result.confidence_score,
            feedback_markdown: res.result.feedback_markdown
          },
          token
        );
      }
    } catch (err) {
      setError(err.message || "Failed running speech answer evaluation.");
    } finally {
      setLoadingFeedback(false);
    }
  };

  const handleFetchTips = async () => {
    setLoadingFeedback(true);
    setError('');
    
    try {
      const token = await getToken();
      const res = await api.getTips(question.question, role, type, token);
      if (res.success) {
        setTips(res.result);
      }
    } catch (err) {
      setError(err.message || "Failed fetching interview hints.");
    } finally {
      setLoadingFeedback(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="page-header">
        <h2 className="text-3xl font-extrabold font-outfit text-gradient">Voice Mock Interview</h2>
        <p className="text-slate-400 text-sm">
          Supercharge verbal skills. AI speaks the interview questions — Candidate speaks the answers — Detailed scores calculated in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Selection */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6 space-y-5">
            <h3 className="text-lg font-bold font-outfit text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
              <Mic size={18} className="text-brand-400" />
              <span>Session Setup</span>
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Target Role</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option>Associate Product Manager</option>
                <option>Business Analyst</option>
                <option>Product Analyst</option>
                <option>Data Analyst</option>
                <option>Data Scientist</option>
                <option>Software Development Engineer (SDE-1)</option>
                <option>Frontend Developer</option>
                <option>Backend Developer</option>
                <option>Full Stack Developer</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Interview Type</label>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option>Behavioral — HR Round</option>
                <option>Case Study — PM Round</option>
                <option>Technical — SQL / Data</option>
                <option>Technical — Coding / DSA</option>
                <option>Technical — System Design</option>
                <option>Product Sense</option>
              </select>
            </div>

            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button 
              onClick={handleGenerateQuestion}
              disabled={loading}
              className="w-full btn-primary py-3.5"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>AI Conducting...</span>
                </>
              ) : (
                <>
                  <Play size={18} />
                  <span>Ask Career Question</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Active Terminal Display */}
        <div className="lg:col-span-8 space-y-6">
          {!question ? (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center h-full min-h-[350px]">
              <div className="w-16 h-16 bg-slate-800/50 text-slate-400 rounded-2xl flex items-center justify-center mb-4">
                <Mic size={32} />
              </div>
              <h4 className="text-lg font-bold font-outfit text-slate-200">Session Idle</h4>
              <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                Choose your role and interview theme on the left, then click the start button. The AI will verbally read out the question and wait for your microphone speech input.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Question display card */}
              <div className="glass-card p-6 border-brand-500/20 bg-dark-800/80 space-y-4 relative">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-extrabold px-2.5 py-1 rounded bg-brand-500/20 text-brand-400">
                    Active Question
                  </span>
                  <button 
                    onClick={() => speakText(question.question)}
                    className="p-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-slate-300 transition-colors"
                    title="Speak Question verbally"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>
                
                <h4 className="text-md font-bold text-slate-100 font-outfit leading-relaxed">{question.question}</h4>
                
                <div className="flex gap-2">
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">
                    Difficulty: {question.difficulty}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400">
                    Focus: {question.focus}
                  </span>
                </div>
              </div>

              {/* Answer record card */}
              <div className="glass-card p-6 space-y-5">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-bold text-slate-200 font-outfit">Your Placement Answer</h4>
                  <button 
                    onClick={toggleRecording}
                    className={`py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${isRecording ? 'bg-rose-600 text-white animate-pulse' : 'bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20'}`}
                  >
                    {isRecording ? <MicOff size={14} /> : <Mic size={14} />}
                    <span>{isRecording ? "Listening (Click Stop)" : "Record with Voice"}</span>
                  </button>
                </div>

                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Record using the voice microphone, or type your comprehensive placement response directly in this area..."
                  className="w-full bg-dark-700/50 border border-slate-800 rounded-xl p-4 h-32 text-xs text-slate-200 focus:outline-none focus:border-brand-500 transition-colors resize-none leading-relaxed"
                ></textarea>

                <div className="flex gap-3">
                  <button 
                    onClick={handleEvaluate}
                    disabled={loadingFeedback}
                    className="flex-1 btn-primary py-3 text-xs tracking-wider"
                  >
                    {loadingFeedback ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />}
                    <span>Submit to AI Scorer</span>
                  </button>
                  <button 
                    onClick={handleFetchTips}
                    disabled={loadingFeedback}
                    className="flex-1 btn-secondary py-3 text-xs tracking-wider"
                  >
                    <List size={14} />
                    <span>Get Answer Framework</span>
                  </button>
                </div>
              </div>

              {/* Tips Section */}
              {tips && (
                <div className="glass-card p-6 space-y-4 border-indigo-500/20 bg-indigo-950/5">
                  <h4 className="text-md font-bold font-outfit text-slate-200 border-b border-indigo-500/10 pb-2">AI Expected Answer Tips</h4>
                  <div className="prose prose-invert prose-sm text-slate-300 whitespace-pre-wrap text-xs font-sans leading-relaxed">
                    {tips}
                  </div>
                </div>
              )}

              {/* Evaluation score report display */}
              {evaluation && (
                <div className="space-y-6">
                  {/* Scores dashboard */}
                  <div className="glass-card p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div className="text-center space-y-2 md:border-r md:border-slate-800">
                      <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full border-4 border-slate-800 bg-dark-700/30">
                        <span className="text-2xl font-black text-indigo-400">{evaluation.overall_score}</span>
                      </div>
                      <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Overall</h5>
                    </div>

                    <div className="md:col-span-3 grid grid-cols-3 gap-4 text-center">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Technical</span>
                        <div className="text-xl font-black text-slate-100">{evaluation.technical_score}%</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Voice flow</span>
                        <div className="text-xl font-black text-slate-100">{evaluation.communication_score}%</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Confidence</span>
                        <div className="text-xl font-black text-slate-100">{evaluation.confidence_score}%</div>
                      </div>
                    </div>
                  </div>

                  {/* Feedback Markdown */}
                  <div className="glass-card p-6 space-y-4">
                    <h4 className="text-md font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
                      <Award size={18} className="text-emerald-400" />
                      <span>Detailed Communication Assessment</span>
                    </h4>
                    <div className="prose prose-invert prose-sm text-slate-300 whitespace-pre-wrap text-xs font-sans leading-relaxed">
                      {evaluation.feedback_markdown}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
