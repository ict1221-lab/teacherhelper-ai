
import React from 'react';
import { EducationOffice, ViewType } from '../types';
import { OFFICES_OF_EDUCATION } from '../constants';

interface SettingsProps {
  currentOffice: EducationOffice | null;
  setOffice: (office: EducationOffice) => void;
  setActiveView: (view: ViewType) => void;
}

const Settings: React.FC<SettingsProps> = ({ currentOffice, setOffice, setActiveView }) => {
  const handleSave = () => {
    if (currentOffice) {
      alert(`${currentOffice.name}으로 설정되었습니다.`);
      setActiveView('dashboard');
    } else {
      alert("교육청을 선택해 주세요.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <i className="fas fa-cog text-indigo-600"></i>
          설정 및 정보
        </h2>

        <section className="mb-8">
          <label className="block text-sm font-semibold text-slate-700 mb-3">소속 교육청 선택</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {OFFICES_OF_EDUCATION.map((office) => (
              <button
                key={office.id}
                onClick={() => setOffice(office)}
                className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                  currentOffice?.id === office.id
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-400 hover:text-indigo-500'
                }`}
              >
                {office.name}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-500 flex items-start gap-2">
            <i className="fas fa-info-circle mt-0.5"></i>
            선택하신 교육청의 공식 자료와 지침을 우선적으로 검색합니다.
          </p>
        </section>

        <section className="pt-6 border-t border-slate-100">
          <h3 className="font-bold text-slate-800 mb-3">내 정보</h3>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">현재 소속</span>
              <span className="font-medium text-slate-800">{currentOffice?.name || '미설정'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">지역</span>
              <span className="font-medium text-slate-800">{currentOffice?.region || '-'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">앱 버전</span>
              <span className="font-medium text-slate-800">v1.0.0</span>
            </div>
          </div>
        </section>

        <button 
          onClick={handleSave}
          className="w-full mt-8 bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
        >
          저장하고 대시보드로 이동
        </button>
      </div>
    </div>
  );
};

export default Settings;
