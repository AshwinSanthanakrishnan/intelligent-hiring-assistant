import React, { useState, useCallback, useMemo } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { analyzeHiringData } from './services/geminiService';
import type { Candidate, AnalysisResult, JobId } from './types';
import { JOB_DESCRIPTIONS, JOB_DISPLAY_NAMES } from './constants';
import { CandidateCard } from './components/CandidateCard';
import { BrainCircuitIcon, PlusIcon, SparklesIcon, TrashIcon, UserIcon, ClipboardIcon, UploadIcon } from './components/Icons';

// Configure the PDF.js worker from a CDN. This is required for the library to work.
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@4.4.168/build/pdf.worker.min.mjs`;

const App: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobId>('DA');
  const [jobDescription, setJobDescription] = useState<string>(JOB_DESCRIPTIONS.DA);
  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: 1, name: 'Alice Johnson', cv: '' },
    { id: 2, name: 'Bob Williams', cv: '' },
  ]);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [jobSkills, setJobSkills] = useState<string[]>([]);
  const [finalReport, setFinalReport] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleJobSelection = (jobId: JobId) => {
    setSelectedJob(jobId);
    if (jobId !== 'CUSTOM') {
      setJobDescription(JOB_DESCRIPTIONS[jobId]);
    } else {
      setJobDescription('');
    }
  };

  const handleAddCandidate = () => {
    const newCandidate: Candidate = {
      id: Date.now(),
      name: `Candidate ${candidates.length + 1}`,
      cv: '',
    };
    setCandidates([...candidates, newCandidate]);
  };

  const handleRemoveCandidate = (id: number) => {
    setCandidates(candidates.filter(c => c.id !== id));
    setAnalysisResults(analysisResults.filter(r => r.candidateId !== id));
  };

  const handleCandidateNameChange = (id: number, value: string) => {
    setCandidates(candidates.map(c =>
      c.id === id ? { ...c, name: value } : c
    ));
  };

  const handleFileUpload = (id: number, file: File | null) => {
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setError(`Unsupported file type for ${file.name}. Please upload a .pdf file.`);
      setTimeout(() => setError(null), 5000);
      return;
    }
    setError(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        if (!arrayBuffer) throw new Error("Could not read file buffer.");
        
        const loadingTask = pdfjsLib.getDocument(arrayBuffer);
        const pdf = await loadingTask.promise;
        
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map(item => ('str' in item ? item.str : '')).join(' ');
          fullText += pageText + '\n\n';
        }

        setCandidates(candidates.map(c =>
          c.id === id ? { ...c, cv: fullText.trim(), fileName: file.name } : c
        ));
      } catch (pdfError) {
        console.error("Error parsing PDF:", pdfError);
        setError(`Error parsing PDF file ${file.name}. It might be corrupted or protected.`);
        setTimeout(() => setError(null), 5000);
      }
    };
    reader.onerror = () => {
      setError(`Error reading file ${file.name}.`);
      setTimeout(() => setError(null), 5000);
    };
    reader.readAsArrayBuffer(file);
  };

  const handleSubmit = useCallback(async () => {
    if (!jobDescription.trim() || candidates.some(c => !c.cv.trim() || !c.name.trim())) {
      setError('Please provide a job description, and ensure every candidate has a name and an uploaded CV.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResults([]);
    setFinalReport('');
    setJobSkills([]);

    try {
      const result = await analyzeHiringData(jobDescription, candidates);
      setJobSkills(result.jobSkills);

      const resultsWithIds = result.candidatesAnalysis.map(analysis => {
        const candidate = candidates.find(c => c.name === analysis.candidateName);
        return {
          ...analysis,
          candidateId: candidate ? candidate.id : 0,
        };
      }).sort((a, b) => b.matchScore - a.matchScore);

      setAnalysisResults(resultsWithIds);
      setFinalReport(result.finalReport);
    } catch (e) {
      setError('An error occurred. Please check your API key and network connection, then try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [jobDescription, candidates]);

  const sortedResults = useMemo(() => {
    return [...analysisResults].sort((a, b) => b.matchScore - a.matchScore);
  }, [analysisResults]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <main className="container mx-auto p-4 md:p-8">
        
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Intelligent Hiring Assistant
          </h1>
          <p className="mt-2 text-lg text-slate-400">
            Analyze CVs, Rank Candidates, and Generate Reports with AI
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Inputs */}
          <div className="flex flex-col gap-6">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg">
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3 text-cyan-300"><ClipboardIcon /> Job Description</h2>
              <div className="flex gap-2 mb-4">
                {(Object.keys(JOB_DESCRIPTIONS) as (keyof typeof JOB_DESCRIPTIONS)[]).map(jobId => (
                  <button key={jobId} onClick={() => handleJobSelection(jobId)} className={`px-4 py-2 text-sm rounded-md transition-colors duration-200 ${selectedJob === jobId ? 'bg-cyan-500 text-white font-semibold' : 'bg-slate-700 hover:bg-slate-600'}`}>{JOB_DISPLAY_NAMES[jobId]}</button>
                ))}
                 <button onClick={() => handleJobSelection('CUSTOM')} className={`px-4 py-2 text-sm rounded-md transition-colors duration-200 ${selectedJob === 'CUSTOM' ? 'bg-cyan-500 text-white font-semibold' : 'bg-slate-700 hover:bg-slate-600'}`}>Custom</button>
              </div>
              <textarea
                value={jobDescription}
                onChange={(e) => {
                  setJobDescription(e.target.value)
                  setSelectedJob('CUSTOM')
                }}
                placeholder="Paste the job description here..."
                className="w-full h-48 p-3 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-shadow"
              />
            </div>

            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg">
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3 text-cyan-300"><UserIcon/> Candidate CVs</h2>
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2">
                {candidates.map((candidate) => (
                  <div key={candidate.id} className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                    <div className="flex justify-between items-center mb-2">
                      <input
                        type="text"
                        value={candidate.name}
                        onChange={(e) => handleCandidateNameChange(candidate.id, e.target.value)}
                        className="bg-transparent font-semibold focus:outline-none w-full"
                      />
                      <button onClick={() => handleRemoveCandidate(candidate.id)} className="text-slate-500 hover:text-red-400 transition-colors">
                        <TrashIcon />
                      </button>
                    </div>
                     <div className="flex items-center gap-2 text-sm">
                        <label htmlFor={`file-upload-${candidate.id}`} className="cursor-pointer flex-shrink-0 flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-md transition-colors">
                            <UploadIcon className="w-4 h-4" />
                            <span>Upload CV (.pdf)</span>
                        </label>
                        <input
                            id={`file-upload-${candidate.id}`}
                            type="file"
                            className="hidden"
                            accept=".pdf,application/pdf"
                            onChange={(e) => {
                                const file = e.target.files ? e.target.files[0] : null;
                                handleFileUpload(candidate.id, file);
                                e.target.value = ''; // Reset input to allow re-uploading the same file
                            }}
                        />
                        {candidate.fileName ? (
                           <div className="text-slate-400 bg-slate-800 px-2 py-1 rounded-md overflow-hidden min-w-0">
                                <p className="truncate" title={candidate.fileName}>{candidate.fileName}</p>
                           </div>
                        ) : (
                           <span className="text-slate-500 text-xs italic">No CV uploaded.</span>
                        )}
                    </div>
                  </div>
                ))}
              </div>
               <button onClick={handleAddCandidate} className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
                <PlusIcon /> Add Candidate
              </button>
            </div>
          </div>
          
          {/* Right Column: Outputs */}
          <div className="flex flex-col gap-6">
              <button onClick={handleSubmit} disabled={isLoading} className="w-full flex items-center justify-center gap-3 px-6 py-4 text-lg font-bold bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                <>
                  <BrainCircuitIcon /> Analyze Candidates
                </>
              )}
            </button>

            {error && <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">{error}</div>}

            {analysisResults.length > 0 && (
                 <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-purple-300">Required Job Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {jobSkills.map(skill => <span key={skill} className="bg-slate-700 text-sm px-3 py-1 rounded-full">{skill}</span>)}
                    </div>
                </div>
            )}

            {analysisResults.length > 0 && (
                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4 text-cyan-300">Candidate Ranking</h2>
                    <div className="space-y-4">
                        {sortedResults.map(result => (
                            <CandidateCard key={result.candidateId} result={result} jobSkills={jobSkills} />
                        ))}
                    </div>
                </div>
            )}

            {finalReport && (
                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3 text-cyan-300"><SparklesIcon /> AI-Generated Report</h2>
                    <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap bg-slate-900 p-4 rounded-lg border border-slate-600 text-slate-300">
                        {finalReport}
                    </div>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;