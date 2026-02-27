
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { EducationOffice } from '../types';

interface DocumentSearchProps {
  office: EducationOffice | null;
}

const DocumentSearch: React.FC<DocumentSearchProps> = ({ office }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{ text: string; urls: { title: string; uri: string }[] } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || !office) return;

    setIsLoading(true);
    try {
      const searchResult = await geminiService.searchDocuments(query, office.name);
      setResults(searchResult);
    } catch (error) {
      alert("검색 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!office) return <div className="p-8 text-center text-slate-500">교육청을 먼저 설정해주세요.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <i className="fas fa-search text-indigo-600"></i>
          {office.name} 자료 검색
        </h2>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="예: 교외체험학습 신청서 서식, 2024 학사일정..."
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center gap-2"
          >
            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-search"></i>}
            검색
          </button>
        </form>
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="text-slate-500">교육청 누리집과 웹 데이터를 분석하고 있습니다...</p>
        </div>
      )}

      {results && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg mb-3">AI 요약 결과</h3>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
              {results.text}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg mb-4">관련 링크 및 자료</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.urls.length > 0 ? (
                results.urls.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 transition-all flex items-center justify-between group"
                  >
                    <div className="flex-1 overflow-hidden">
                      <p className="font-medium text-slate-800 truncate">{link.title}</p>
                      <p className="text-xs text-slate-400 truncate">{link.uri}</p>
                    </div>
                    <i className="fas fa-chevron-right text-slate-300 group-hover:text-indigo-500 ml-2"></i>
                  </a>
                ))
              ) : (
                <p className="text-slate-500 col-span-full py-4 text-center">직접적인 자료 링크를 찾지 못했습니다. 위 요약 내용을 참고하세요.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentSearch;
