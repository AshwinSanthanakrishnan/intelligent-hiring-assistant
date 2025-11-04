
import React, { useState } from 'react';
import type { AnalysisResult } from '../types';
import { ChevronDownIcon, CheckCircleIcon, XCircleIcon } from './Icons';

interface CandidateCardProps {
  result: AnalysisResult;
  jobSkills: string[];
}

export const CandidateCard: React.FC<CandidateCardProps> = ({ result, jobSkills }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const matchedSkills = result.extractedSkills.filter(skill => 
    jobSkills.some(jobSkill => jobSkill.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(jobSkill.toLowerCase()))
  );
  const unmatchedSkills = result.extractedSkills.filter(skill => !matchedSkills.includes(skill));

  const scoreColor = result.matchScore >= 75 ? 'bg-green-500' : result.matchScore >= 50 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden transition-all duration-300">
      <div className="p-4 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex justify-between items-center">
          <h4 className="text-lg font-bold text-slate-200">{result.candidateName}</h4>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-slate-400">Match Score</span>
              <p className="font-bold text-xl">{result.matchScore}%</p>
            </div>
            <button className="text-slate-400">
              <ChevronDownIcon className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5 mt-2">
          <div className={`${scoreColor} h-2.5 rounded-full`} style={{ width: `${result.matchScore}%` }}></div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="px-4 pb-4 bg-slate-800/50">
          <div className="border-t border-slate-700 pt-4">
            <h5 className="font-semibold mb-2 text-purple-300">AI Summary</h5>
            <p className="text-sm text-slate-300 mb-4">{result.summary}</p>

            <h5 className="font-semibold mb-2 text-purple-300">Skill Analysis</h5>
            <div>
              <p className="text-sm font-medium mb-1 text-green-400 flex items-center gap-2"><CheckCircleIcon/> Matched Skills ({matchedSkills.length})</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {matchedSkills.map(skill => (
                  <span key={skill} className="bg-green-900/50 text-green-300 text-xs px-2.5 py-1 rounded-full">{skill}</span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-1 text-slate-400 flex items-center gap-2"><XCircleIcon/> Additional Skills ({unmatchedSkills.length})</p>
              <div className="flex flex-wrap gap-1.5">
                {unmatchedSkills.map(skill => (
                  <span key={skill} className="bg-slate-700 text-slate-300 text-xs px-2.5 py-1 rounded-full">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
