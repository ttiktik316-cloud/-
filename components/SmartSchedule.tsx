
import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, BookOpen, User, RefreshCcw, Save } from 'lucide-react';
import { generateSmartSchedule } from '../services/geminiService';

const SmartSchedule: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [grade, setGrade] = useState('10');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setSaved(false);
    try {
      // Mock subjects based on grade for the prompt
      const subjects = ["الرياضيات", "الفيزياء", "اللغة العربية", "اللغة الإنجليزية", "الكيمياء", "التاريخ", "التربية الإسلامية"];
      const result = await generateSmartSchedule(grade, subjects);
      if (result && result.schedule) {
        setSchedule(result.schedule);
      } else {
        setError("فشل في توليد الجدول، تأكد من مفتاح API");
      }
    } catch (err) {
      setError("حدث خطأ أثناء الاتصال بالذكاء الاصطناعي");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    // Mock Save
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-l from-primary to-secondary p-8 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-10 -translate-y-10 blur-2xl"></div>
        <div className="relative z-10">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Sparkles className="text-yellow-300" />
                        منشئ الجداول الذكي
                    </h2>
                    <p className="mt-2 text-cyan-100 max-w-lg">
                        استخدم قوة الذكاء الاصطناعي Google Gemini لتوليد جداول دراسية متوازنة تلقائياً بناءً على المواد والمعلمين المتاحين.
                    </p>
                </div>
            </div>
            
            <div className="mt-6 flex flex-wrap gap-4 items-end justify-between">
                <div className="flex items-end gap-4">
                    <div>
                        <label className="block text-sm text-cyan-100 mb-1">الصف الدراسي</label>
                        <select 
                            value={grade} 
                            onChange={(e) => setGrade(e.target.value)}
                            className="bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-yellow-400 option:text-black"
                        >
                            <option value="9" className="text-black">الصف التاسع</option>
                            <option value="10" className="text-black">الصف العاشر</option>
                            <option value="11" className="text-black">الصف الحادي عشر</option>
                            <option value="12" className="text-black">الصف الثاني عشر</option>
                        </select>
                    </div>
                    <button 
                        onClick={handleGenerate}
                        disabled={loading}
                        className="bg-accent hover:bg-yellow-400 text-slate-900 font-bold px-6 py-2 rounded-lg shadow-lg flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? <RefreshCcw className="animate-spin" /> : <Sparkles size={18} />}
                        {loading ? 'جاري التحليل...' : 'توليد الجدول الآن'}
                    </button>
                </div>

                {schedule.length > 0 && (
                   <button 
                        onClick={handleSave}
                        className="bg-white/20 hover:bg-white/30 text-white border border-white/40 font-bold px-6 py-2 rounded-lg shadow-sm flex items-center gap-2 transition"
                   >
                        <Save size={18} />
                        {saved ? 'تم الحفظ' : 'حفظ الجدول'}
                   </button>
                )}
            </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
            {error}
        </div>
      )}

      {saved && (
          <div className="bg-green-100 text-green-700 p-3 rounded-xl border border-green-200 text-sm font-bold text-center animate-in fade-in">
             تم حفظ الجدول الدراسي بنجاح!
          </div>
      )}

      {/* Schedule Display */}
      {schedule.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {days.map((day) => {
                const daySchedule = schedule.filter(s => s.day.includes(day) || s.day === day);
                return (
                    <div key={day} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                        <div className="bg-slate-50 p-3 text-center border-b border-gray-100 font-bold text-gray-700">
                            {day}
                        </div>
                        <div className="p-2 space-y-2 flex-1">
                            {daySchedule.map((item, idx) => (
                                <div key={idx} className="bg-blue-50 p-3 rounded-lg border border-blue-100 hover:bg-blue-100 transition">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
                                            حصة {item.period}
                                        </span>
                                    </div>
                                    <h4 className="font-bold text-gray-800 text-sm flex items-center gap-1">
                                        <BookOpen size={14} className="text-blue-500" />
                                        {item.subject}
                                    </h4>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                        <User size={12} />
                                        {item.teacher}
                                    </p>
                                </div>
                            ))}
                            {daySchedule.length === 0 && (
                                <div className="text-center text-gray-400 text-sm py-8">
                                    لا يوجد حصص
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
      ) : (
        !loading && (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-500">لا يوجد جدول للعرض</h3>
                <p className="text-gray-400 text-sm">اضغط على زر التوليد لإنشاء جدول جديد باستخدام الذكاء الاصطناعي</p>
            </div>
        )
      )}
    </div>
  );
};

export default SmartSchedule;
