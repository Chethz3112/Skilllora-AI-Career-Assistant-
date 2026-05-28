import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  FileText, Upload, Sparkles, Flame, CheckCircle, AlertTriangle, 
  RefreshCw, ShieldAlert, Sparkle, Download, Award
} from 'lucide-react';
import jsPDF from 'jspdf';

export default function ResumeAnalyzer() {
  const { user, getToken } = useAuth();
  
  const [role, setRole] = useState('Software Development Engineer (SDE-1)');
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('analysis');
  
  // Results states
  const [analysisResult, setAnalysisResult] = useState('');
  const [atsResult, setAtsResult] = useState(null);
  const [roastResult, setRoastResult] = useState('');

  // Handle manual file extraction
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    
    const reader = new FileReader();
    reader.onload = (evt) => {
      // Decode raw bytes to string
      const text = evt.target.result;
      setResumeText(text);
    };
    reader.readAsText(file);
  };

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      setError("Please paste your resume text or upload a text file.");
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const token = await getToken();
      
      // Execute Analyzer + Score + Roast concurrently
      const [analysisRes, scoreRes, roastRes] = await Promise.all([
        api.analyzeResume(resumeText, role, token),
        api.scoreResume(resumeText, role, token),
        api.roastResume(resumeText, role, token)
      ]);
      
      if (analysisRes.success) {
        setAnalysisResult(analysisRes.result);
      }
      if (scoreRes.success) {
        setAtsResult(scoreRes.result);
      }
      if (roastRes.success) {
        setRoastResult(roastRes.result);
      }
      
      // Save report in user profile database
      await api.saveReport(
        user.uid, 
        'resume', 
        `Resume Analysis: ${role}`, 
        {
          ats_percentage: scoreRes.result?.ats_percentage || 80,
          formatting_score: scoreRes.result?.formatting_score || 80,
          grammar_score: scoreRes.result?.grammar_score || 80,
          action_verbs_score: scoreRes.result?.action_verbs_score || 80,
          quantified_achievements_score: scoreRes.result?.quantified_achievements_score || 80,
          skill_relevance_score: scoreRes.result?.skill_relevance_score || 80,
          missing_skills: scoreRes.result?.missing_skills || [],
          suggestions: scoreRes.result?.suggestions || [],
          analysis_markdown: analysisRes.result,
          roast_raw: roastRes.result
        }, 
        token
      );
      
    } catch (err) {
      setError(err.message || "Failed running analysis. Please verify your connection.");
    } finally {
      setLoading(false);
    }
  };

  // Professional PDF compilation using jsPDF
  const handleDownloadPDF = () => {
    if (!atsResult) return;
    
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(99, 102, 241); // indigo color
    doc.text("SKILLORA AI PERFORMANCE REPORT", 14, 20);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text("AI-Powered Placement Prep Engine", 14, 26);
    
    doc.setDrawColor(226, 232, 240);
    doc.line(14, 30, 196, 30);
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(`Candidate Portfolio Analysis: SDE Setup`, 14, 40);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Target Role: ${role}`, 14, 48);
    doc.text(`ATS Score: ${atsResult.ats_percentage}%`, 14, 56);
    
    doc.setFont("helvetica", "bold");
    doc.text("ATS Score Breakdown:", 14, 70);
    doc.setFont("helvetica", "normal");
    doc.text(`- Formatting: ${atsResult.formatting_score}%`, 14, 78);
    doc.text(`- Grammar & Typos: ${atsResult.grammar_score}%`, 14, 84);
    doc.text(`- Action Verbs: ${atsResult.action_verbs_score}%`, 14, 90);
    doc.text(`- Quantified Metrics: ${atsResult.quantified_achievements_score}%`, 14, 96);
    doc.text(`- Skill Relevance: ${atsResult.skill_relevance_score}%`, 14, 102);
    
    doc.setFont("helvetica", "bold");
    doc.text("Missing Keywords Checklist:", 14, 115);
    doc.setFont("helvetica", "normal");
    const missingStr = atsResult.missing_skills.join(", ");
    doc.text(doc.splitTextToSize(missingStr, 175), 14, 122);
    
    doc.setFont("helvetica", "bold");
    doc.text("Actionable Resume Optimization Tips:", 14, 140);
    doc.setFont("helvetica", "normal");
    let y = 148;
    atsResult.suggestions.forEach((s, idx) => {
      doc.text(doc.splitTextToSize(`${idx + 1}. ${s}`, 175), 14, y);
      y += 12;
    });
    
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("Skillora AI © 2026. Certified Printable Performance Summary Report.", 14, 280);
    
    doc.save(`SkilloraAI_Report_${user.displayName || 'Graduate'}.pdf`);
  };

  return (
    <div className="space-y-8">
      <div className="page-header">
        <h2 className="text-3xl font-extrabold font-outfit text-gradient">Resume Analyzer</h2>
        <p className="text-slate-400 text-sm">
          Run placement-level ATS evaluations, match core target roles, and rewrite bullets in Hinglish/English.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs block */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 space-y-5">
            <h3 className="text-lg font-bold font-outfit text-slate-200 border-b border-slate-800 pb-3 flex items-center gap-2">
              <FileText size={18} className="text-brand-400" />
              <span>Input Parameters</span>
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Target Placement Role</label>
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
                <option>DevOps Engineer</option>
                <option>UI/UX Designer</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Resume File Upload</label>
              <label className="border-2 border-dashed border-slate-800 hover:border-brand-500/50 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors bg-dark-700/20 group">
                <Upload size={28} className="text-slate-500 group-hover:text-brand-400 mb-2 transition-colors" />
                <span className="text-xs font-semibold text-slate-300">Choose resume file</span>
                <span className="text-[10px] text-slate-500 mt-1">Accepts plain text, docx, PDF text (.txt)</span>
                <input 
                  type="file" 
                  accept=".txt,.doc,.docx"
                  onChange={handleFileUpload} 
                  className="hidden" 
                />
              </label>
              {fileName && (
                <div className="p-3 bg-brand-500/10 border border-brand-500/20 rounded-lg text-[11px] text-indigo-300 flex items-center justify-between">
                  <span>📄 {fileName}</span>
                  <button onClick={() => { setFileName(''); setResumeText(''); }} className="hover:underline">Clear</button>
                </div>
              )}
            </div>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-800/80"></div>
              <span className="flex-shrink mx-4 text-slate-500 text-xs font-bold uppercase">or</span>
              <div className="flex-grow border-t border-slate-800/80"></div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Paste Resume Content</label>
              <textarea 
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume lines or plain text contents directly..."
                className="w-full bg-dark-700/50 border border-slate-800 rounded-xl p-4 h-48 text-xs text-slate-200 focus:outline-none focus:border-brand-500 transition-colors resize-none font-mono"
              ></textarea>
            </div>

            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-300 text-xs flex items-center gap-2">
                <ShieldAlert size={16} />
                <span>{error}</span>
              </div>
            )}

            <button 
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full btn-primary py-3.5"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>AI Agent Evaluating...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>Begin AI Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output panels block */}
        <div className="lg:col-span-7">
          {!atsResult && !analysisResult ? (
            <div className="glass-card p-12 text-center flex flex-col items-center justify-center h-full min-h-[450px]">
              <div className="w-16 h-16 bg-slate-800/50 text-slate-400 rounded-2xl flex items-center justify-center mb-4">
                <FileText size={32} />
              </div>
              <h4 className="text-lg font-bold font-outfit text-slate-200">No Analysis Done Yet</h4>
              <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed">
                Paste your resume text or upload a plain file on the left side, choose your target role, and trigger the AI model to grade your placement portfolio.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Tab Navigation header */}
              <div className="flex border-b border-slate-800 bg-dark-800/40 p-1.5 rounded-xl gap-2">
                <button
                  onClick={() => setActiveTab('analysis')}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'analysis' ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:bg-dark-700/50'}`}
                >
                  <FileText size={16} />
                  <span>Hinglish Critique</span>
                </button>
                <button
                  onClick={() => setActiveTab('ats')}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'ats' ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:bg-dark-700/50'}`}
                >
                  <Award size={16} />
                  <span>ATS Scoreboard</span>
                </button>
                <button
                  onClick={() => setActiveTab('roast')}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-1.5 ${activeTab === 'roast' ? 'bg-brand-600 text-white shadow-lg' : 'text-slate-400 hover:bg-dark-700/50'}`}
                >
                  <Flame size={16} />
                  <span>Comedian Roast</span>
                </button>
              </div>

              {/* Tab 1: Hinglish Detailed Analysis */}
              {activeTab === 'analysis' && (
                <div className="glass-card p-6 space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <h3 className="text-lg font-bold font-outfit text-slate-100 flex items-center gap-2">
                      <Sparkle size={18} className="text-indigo-400" />
                      <span>Hinglish Detailed Critique</span>
                    </h3>
                  </div>
                  
                  <div className="prose prose-invert prose-sm max-w-none text-slate-300 whitespace-pre-wrap text-xs leading-relaxed font-sans">
                    {analysisResult}
                  </div>
                </div>
              )}

              {/* Tab 2: ATS Scorer Details */}
              {activeTab === 'ats' && atsResult && (
                <div className="space-y-6">
                  {/* Gauge score card */}
                  <div className="glass-card p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div className="text-center space-y-2">
                      <div className="relative inline-flex items-center justify-center w-28 h-28 rounded-full border-4 border-slate-800 bg-dark-700/30">
                        <span className="text-3xl font-extrabold font-outfit text-emerald-400">{atsResult.ats_percentage}%</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Aggregate ATS Fit</h4>
                    </div>

                    <div className="md:col-span-2 space-y-3">
                      <h4 className="text-sm font-bold text-slate-200 mb-2 font-outfit">Detailed Criteria Breakdown</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Formatting Checklist</span><span>{atsResult.formatting_score}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${atsResult.formatting_score}%` }}></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Grammar, Structure & Typos</span><span>{atsResult.grammar_score}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${atsResult.grammar_score}%` }}></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Action Verbs Intensity</span><span>{atsResult.action_verbs_score}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${atsResult.action_verbs_score}%` }}></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Quantified Metric Proofs</span><span>{atsResult.quantified_achievements_score}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${atsResult.quantified_achievements_score}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Suggestions checklist card */}
                  <div className="glass-card p-6 space-y-4">
                    <h4 className="text-md font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2">Critical Optimization Suggestions</h4>
                    <div className="space-y-3">
                      {atsResult.suggestions.map((s, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-dark-700/20 border border-slate-800 rounded-xl text-xs text-slate-300">
                          <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills gaps card */}
                  <div className="glass-card p-6 space-y-3">
                    <h4 className="text-md font-bold font-outfit text-slate-200 border-b border-slate-800 pb-2">Identified ATS Keyword Gaps</h4>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {atsResult.missing_skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                          🔍 {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={handleDownloadPDF}
                    className="w-full btn-secondary py-3 text-xs tracking-wider flex items-center justify-center gap-1.5 border border-indigo-500/20 bg-indigo-500/5 text-indigo-300 hover:bg-indigo-500/10"
                  >
                    <Download size={16} />
                    <span>Download Certified PDF Report</span>
                  </button>
                </div>
              )}

              {/* Tab 3: Savage Comedian Roast */}
              {activeTab === 'roast' && (
                <div className="glass-card border-rose-500/20 bg-gradient-to-br from-rose-950/20 to-dark-900/60 p-8 space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-rose-500/10 filter blur-2xl rounded-full"></div>
                  
                  <div className="flex justify-between items-center border-b border-rose-500/20 pb-4">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider text-rose-400 font-extrabold">Savage Career Critic</span>
                      <h3 className="text-xl font-black font-outfit text-rose-300 flex items-center gap-2">
                        <Flame size={22} className="text-rose-500" />
                        <span>The Standing Roast!</span>
                      </h3>
                    </div>
                  </div>
                  
                  <div className="prose prose-invert prose-rose text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-mono select-none">
                    {roastResult}
                  </div>
                  
                  <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl text-[10px] text-rose-400 text-center uppercase tracking-widest leading-none font-bold">
                    🔥 WARNING: RESUME WAS ROASTED IN LAVA-HEAT COMEDY ROUND!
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
