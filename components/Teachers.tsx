
import React, { useState } from 'react';
import { Teacher } from '../types';
import { Search, Plus, Mail, Phone, Calendar, MoreVertical, Trash2, X, ChevronLeft, Star, BookOpen, Clock, MapPin, Edit2, Check, Download } from 'lucide-react';

const INITIAL_TEACHERS: Teacher[] = [
  { id: 'T001', name: 'أ. محمد الفهيد', subject: 'الرياضيات', load: 18 },
  { id: 'T002', name: 'د. ليلى العمري', subject: 'الفيزياء', load: 16 },
  { id: 'T003', name: 'أ. سعيد الغامدي', subject: 'اللغة العربية', load: 20 },
  { id: 'T004', name: 'أ. نورة السالم', subject: 'الكيمياء', load: 15 },
  { id: 'T005', name: 'أ. جيمس ويلسون', subject: 'اللغة الإنجليزية', load: 22 },
];

const Teachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal & Selection State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', subject: '', load: 15 });
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (teacher?: Teacher) => {
    if (teacher) {
        setEditingId(teacher.id);
        setFormData({ name: teacher.name, subject: teacher.subject, load: teacher.load });
    } else {
        setEditingId(null);
        setFormData({ name: '', subject: '', load: 15 });
    }
    setIsModalOpen(true);
  };

  const handleSaveTeacher = () => {
    if (!formData.name || !formData.subject) return;

    if (editingId) {
        // Update
        setTeachers(teachers.map(t => 
            t.id === editingId 
                ? { ...t, name: formData.name, subject: formData.subject, load: formData.load }
                : t
        ));
    } else {
        // Create
        const teacher: Teacher = {
            id: `T00${teachers.length + 1}`,
            name: formData.name,
            subject: formData.subject,
            load: formData.load
        };
        setTeachers([...teachers, teacher]);
    }

    setIsModalOpen(false);
    setFormData({ name: '', subject: '', load: 15 });
    setEditingId(null);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening profile when clicking delete
    if (window.confirm('هل أنت متأكد من حذف هذا المعلم؟')) {
      setTeachers(teachers.filter(t => t.id !== id));
      if (selectedTeacher?.id === id) setSelectedTeacher(null);
    }
  };

  const handleEditClick = (teacher: Teacher, e: React.MouseEvent) => {
      e.stopPropagation();
      handleOpenModal(teacher);
  }

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + 
      "المعرف,الاسم,المادة,النصاب الأسبوعي\n" +
      teachers.map(t => `${t.id},"${t.name}","${t.subject}",${t.load}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "teachers_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Profile View Component
  if (selectedTeacher) {
    return (
      <div className="animate-in fade-in slide-in-from-right-8 duration-300 space-y-6">
        <div className="flex justify-between items-center">
            <button 
                onClick={() => setSelectedTeacher(null)}
                className="flex items-center gap-2 text-gray-500 hover:text-primary transition"
            >
                <ChevronLeft size={20} className="rotate-180" />
                عودة للقائمة
            </button>
            <div className="flex gap-2">
                 <button 
                    onClick={(e) => handleEditClick(selectedTeacher, e)}
                    className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-slate-50 transition flex items-center gap-2 shadow-sm"
                 >
                    <Edit2 size={16} />
                    تعديل الملف
                 </button>
                 <button 
                    onClick={(e) => handleDelete(selectedTeacher.id, e)}
                    className="bg-red-50 border border-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition flex items-center gap-2 shadow-sm"
                 >
                    <Trash2 size={16} />
                    حذف
                 </button>
            </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-primary to-secondary"></div>
            <div className="px-8 pb-8">
                <div className="relative flex justify-between items-end -mt-12 mb-6">
                    <div className="flex items-end gap-6">
                        <div className="w-24 h-24 bg-white p-1 rounded-2xl shadow-lg">
                             <div className="w-full h-full bg-slate-100 rounded-xl flex items-center justify-center text-3xl font-bold text-gray-400">
                                {selectedTeacher.name.charAt(0)}
                             </div>
                        </div>
                        <div className="mb-1">
                            <h2 className="text-2xl font-bold text-gray-900">{selectedTeacher.name}</h2>
                            <p className="text-gray-500">{selectedTeacher.subject}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                         <button className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-secondary transition flex items-center gap-2">
                            <Mail size={18} />
                            تواصل
                         </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="col-span-2 space-y-6">
                         <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100">
                             <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Clock size={18} className="text-primary"/>
                                الجدول اليومي
                             </h3>
                             <div className="space-y-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-200">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-blue-100 text-blue-600 font-bold px-2 py-1 rounded text-sm">0{i + 7}:00 AM</div>
                                            <div>
                                                <p className="font-bold text-gray-800">{selectedTeacher.subject}</p>
                                                <p className="text-xs text-gray-500">الصف العاشر - A</p>
                                            </div>
                                        </div>
                                        <div className="text-gray-400 text-sm flex items-center gap-1">
                                            <MapPin size={14} />
                                            قاعة 102
                                        </div>
                                    </div>
                                ))}
                             </div>
                         </div>

                         <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100">
                             <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Star size={18} className="text-yellow-500"/>
                                تقييم الأداء
                             </h3>
                             <div className="flex gap-4">
                                <div className="flex-1 bg-white p-4 rounded-xl text-center border border-gray-200">
                                    <p className="text-gray-500 text-xs">تقييم الطلاب</p>
                                    <p className="text-xl font-bold text-primary">4.8/5</p>
                                </div>
                                <div className="flex-1 bg-white p-4 rounded-xl text-center border border-gray-200">
                                    <p className="text-gray-500 text-xs">نسبة الحضور</p>
                                    <p className="text-xl font-bold text-green-600">98%</p>
                                </div>
                                <div className="flex-1 bg-white p-4 rounded-xl text-center border border-gray-200">
                                    <p className="text-gray-500 text-xs">إنجاز المنهج</p>
                                    <p className="text-xl font-bold text-blue-600">85%</p>
                                </div>
                             </div>
                         </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-gray-800 mb-4">معلومات الاتصال</h3>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3 text-gray-600">
                                    <div className="w-8 h-8 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center">
                                        <Mail size={16} />
                                    </div>
                                    <span className="text-sm">teacher.{selectedTeacher.id}@school.edu</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-600">
                                    <div className="w-8 h-8 bg-green-50 text-green-500 rounded-lg flex items-center justify-center">
                                        <Phone size={16} />
                                    </div>
                                    <span className="text-sm">+966 50 123 4567</span>
                                </li>
                                <li className="flex items-center gap-3 text-gray-600">
                                    <div className="w-8 h-8 bg-purple-50 text-purple-500 rounded-lg flex items-center justify-center">
                                        <BookOpen size={16} />
                                    </div>
                                    <span className="text-sm">القسم: العلوم الطبيعية</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">الكادر التعليمي</h2>
          <p className="text-gray-500">إدارة المعلمين والحصص الدراسية</p>
        </div>
        <div className="flex gap-2">
            <button 
              onClick={handleExport}
              className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 transition hover:bg-slate-50"
            >
              <Download size={18} />
              <span>تصدير</span>
            </button>
            <button 
              onClick={() => handleOpenModal()}
              className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 transition shadow-lg shadow-primary/30"
            >
              <Plus size={20} />
              <span>إضافة معلم</span>
            </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="relative">
           <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
           <input 
             type="text" 
             placeholder="بحث باسم المعلم أو المادة..." 
             className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>
      </div>

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTeachers.map((teacher) => (
          <div key={teacher.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition group relative overflow-hidden">
             <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                   {teacher.name.charAt(0)}
                </div>
                <div className="flex gap-1">
                   <button 
                     onClick={(e) => handleEditClick(teacher, e)}
                     className="text-gray-300 hover:text-primary p-1 rounded-full hover:bg-slate-50 transition"
                     title="تعديل"
                   >
                      <Edit2 size={18} />
                   </button>
                   <button 
                     onClick={(e) => handleDelete(teacher.id, e)}
                     className="text-gray-300 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition"
                     title="حذف"
                   >
                      <Trash2 size={18} />
                   </button>
                </div>
             </div>
             
             <h3 className="text-lg font-bold text-gray-800 mb-1">{teacher.name}</h3>
             <p className="text-primary font-medium text-sm bg-primary/5 inline-block px-2 py-1 rounded-lg mb-4">{teacher.subject}</p>
             
             <div className="space-y-3 border-t border-gray-50 pt-4">
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <Calendar size={16} />
                    <span>النصاب: {teacher.load} حصة/أسبوع</span>
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <Mail size={16} />
                    <span>{`teacher.${teacher.id.toLowerCase()}@school.edu`}</span>
                </div>
             </div>

             <div className="mt-6 flex gap-2">
                <button 
                    onClick={() => setSelectedTeacher(teacher)}
                    className="flex-1 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-secondary transition shadow-sm"
                >
                    الملف الشخصي
                </button>
             </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Teacher Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-gray-800">
                {editingId ? 'تعديل بيانات المعلم' : 'إضافة معلم جديد'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">اسم المعلم</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">المادة الدراسية</label>
                <input 
                  type="text" 
                  placeholder="مثال: الفيزياء"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">النصاب الأسبوعي (حصص)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                  value={formData.load}
                  onChange={e => setFormData({...formData, load: parseInt(e.target.value) || 0})}
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3 bg-slate-50">
              <button 
                onClick={handleSaveTeacher}
                disabled={!formData.name || !formData.subject}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-secondary transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Check size={18} />
                {editingId ? 'حفظ التعديلات' : 'إضافة المعلم'}
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 bg-white border border-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teachers;
