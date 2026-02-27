
import React, { useState, useRef } from 'react';
import { geminiService } from '../services/geminiService';

const DocumentTransformer: React.FC = () => {
  const [originalText, setOriginalText] = useState('');
  const [transformedText, setTransformedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setOriginalText(content);
    };
    reader.readAsText(file);
  };

  const handleTransform = async () => {
    if (!originalText.trim()) {
      alert("문서 내용을 입력하거나 파일을 업로드해 주세요.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await geminiService.transformDocument(originalText);
      setTransformedText(result);
    } catch (error) {
      alert("변환 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!transformedText) return;
    const blob = new Blob([transformedText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `최신화_공문_${new Date().getFullYear()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">AI 공문 최신화 변환 ✨</h2>
          <p className="text-slate-500">기존 문서를 올해(2025년) 기준과 최신 교육 정책에 맞춰 자동 변환합니다.</p>
        </div>
        <div className="flex gap-2">
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".txt,.hwp,.docx"
            onChange={handleFileUpload}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-white border border-slate-200 px-5 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <i className="fas fa-file-upload text-indigo-500"></i>
            기존 문서 올리기
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Area */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[500px]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-700">기존 문서 내용</h3>
              <button 
                onClick={() => setOriginalText('')}
                className="text-xs text-slate-400 hover:text-red-500"
              >
                비우기
              </button>
            </div>
            <textarea
              value={originalText}
              onChange={(e) => setOriginalText(e.target.value)}
              placeholder="여기에 문서 내용을 붙여넣거나 파일을 업로드하세요..."
              className="flex-1 w-full p-4 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 resize-none text-sm leading-relaxed text-slate-700"
            />
          </div>
          <button
            onClick={handleTransform}
            disabled={isLoading || !originalText.trim()}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                최신 정책 분석 및 연도 변환 중...
              </>
            ) : (
              <>
                <i className="fas fa-magic"></i>
                AI 공문 최신화 시작하기
              </>
            )}
          </button>
        </div>

        {/* Output Area */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[564px]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">
              <span className="text-indigo-500">2025</span> 최신화 문서 미리보기
            </h3>
            {transformedText && (
              <button
                onClick={handleDownload}
                className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 transition-all flex items-center gap-2"
              >
                <i className="fas fa-download"></i>
                새로운 문서 다운받기
              </button>
            )}
          </div>
          <div className="flex-1 w-full p-4 rounded-xl bg-indigo-50/30 border border-indigo-100 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
            {transformedText || (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
                <i className="fas fa-wand-magic-sparkles text-4xl opacity-20"></i>
                <p>변환된 내용이 여기에 표시됩니다.</p>
              </div>
            )}
          </div>
          <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-2 text-[11px] text-amber-800 leading-tight">
            <i className="fas fa-info-circle mt-0.5"></i>
            <p>변환된 내용은 인공지능이 생성한 것이므로, 실제 시행 전 반드시 소속 기관의 지침과 대조하여 최종 검토해 주시기 바랍니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentTransformer;
