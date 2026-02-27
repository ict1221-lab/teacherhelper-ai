
import React, { useState, useEffect, useRef } from 'react';
import { MyFile } from '../types';

const MyCloud: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [files, setFiles] = useState<MyFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simple hardcoded password for simulation. In real app this would be more secure.
  const VAULT_PASSWORD = '1234'; 

  useEffect(() => {
    if (isAuthenticated) {
      const saved = localStorage.getItem('teacher_files');
      if (saved) setFiles(JSON.parse(saved));
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === VAULT_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert("비밀번호가 틀렸습니다.");
      setPassword('');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("파일 크기가 너무 큽니다. (최대 2MB)");
      return;
    }

    setIsLoading(true);

    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        const newFile: MyFile = {
          id: Date.now().toString(),
          name: file.name,
          size: file.size,
          type: file.type,
          data: base64,
          createdAt: Date.now(),
        };
        const updatedFiles = [newFile, ...files];
        setFiles(updatedFiles);
        localStorage.setItem('teacher_files', JSON.stringify(updatedFiles));
      };
      reader.readAsDataURL(file);
    } catch (err) {
      alert("파일 업로드 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const deleteFile = (id: string) => {
    if (window.confirm("파일을 삭제하시겠습니까?")) {
      const updated = files.filter(f => f.id !== id);
      setFiles(updated);
      localStorage.setItem('teacher_files', JSON.stringify(updated));
    }
  };

  const downloadFile = (file: MyFile) => {
    const link = document.createElement('a');
    link.href = file.data;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center h-[70vh] animate-in zoom-in-95 duration-300">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 max-w-sm w-full text-center">
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-lock text-3xl"></i>
          </div>
          <h2 className="text-2xl font-bold mb-2">문서함 잠금 해제</h2>
          <p className="text-slate-500 mb-6 text-sm">중요 문서를 안전하게 보관하세요. 비밀번호를 입력해 주세요.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호 입력"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center text-lg tracking-widest"
              autoFocus
            />
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
            >
              열기
            </button>
          </form>
          <p className="mt-6 text-xs text-slate-400">초기 비밀번호: 1234</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">온라인 개인 문서함</h2>
          <p className="text-slate-500">어디서든 문서를 업로드하고 다운로드할 수 있는 개인 보관소입니다.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="text-slate-400 hover:text-slate-600 p-2"
            title="로그아웃"
          >
            <i className="fas fa-sign-out-alt text-xl"></i>
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95 flex items-center gap-2"
          >
            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-upload"></i>}
            업로드
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleFileUpload}
          />
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">파일명</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">크기</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">업로드 날짜</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {files.length > 0 ? (
              files.map(file => (
                <tr key={file.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-500 flex items-center justify-center">
                        <i className={`fas ${
                          file.type.includes('image') ? 'fa-file-image' : 
                          file.type.includes('pdf') ? 'fa-file-pdf' :
                          file.type.includes('word') || file.type.includes('hwp') ? 'fa-file-word' : 'fa-file'
                        } text-lg`}></i>
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="font-medium text-slate-700 truncate max-w-xs md:max-w-md">{file.name}</p>
                        <p className="text-[10px] text-slate-400 md:hidden">{formatSize(file.size)} • {new Date(file.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 hidden sm:table-cell">
                    {formatSize(file.size)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 hidden md:table-cell">
                    {new Date(file.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button 
                        onClick={() => downloadFile(file)}
                        className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="다운로드"
                      >
                        <i className="fas fa-download"></i>
                      </button>
                      <button 
                        onClick={() => deleteFile(file.id)}
                        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="삭제"
                      >
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center opacity-30">
                    <i className="fas fa-folder-open text-5xl mb-4"></i>
                    <p className="text-lg">보관된 문서가 없습니다.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="flex items-center gap-3 bg-amber-50 border border-amber-100 p-4 rounded-xl text-amber-800 text-sm">
        <i className="fas fa-exclamation-triangle"></i>
        <p>주의: 본 기능은 브라우저 저장소(LocalStorage)를 사용합니다. 브라우저 캐시를 삭제하면 파일도 삭제될 수 있으니 주의해 주세요.</p>
      </div>
    </div>
  );
};

export default MyCloud;
