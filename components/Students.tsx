
import React, { useState } from 'react';
import { Student } from '../types';
import { Search, Plus, MoreHorizontal, Filter, Download, Trash2, X, Check, Edit2 } from 'lucide-react';

const INITIAL_STUDENTS: Student[] = [
  { id: '1001', name: 'أحمد محمد علي', grade: '10-A', attendanceRate: 98, gpa: 3.8, status: 'active', avatarUrl: 'https://picsum.photos/40/40?random=1' },
  { id: '1002', name: 'سارة خالد عمر', grade: '10-A', attendanceRate: 95, gpa: 4.0, status: 'active', avatarUrl: 'https://picsum.photos/40/40?random=2' },
  { id: '1003', name: 'يوسف إبراهيم', grade: '10-B', attendanceRate: 88, gpa: 3.2, status: 'absent', avatarUrl: 'https://picsum.photos/40/40?random=3' },
  { id: '1004', name: 'فاطمة الزهراء', grade: '11-C', attendanceRate: 92, gpa: 3.9, status: 'active', avatarUrl: 'https://picsum.photos/40/40?random=4' },
  { id: '1005', name: 'عمر المختار', grade: '12-A', attendanceRate: 75, gpa: 2.5, status: 'suspended', avatarUrl: 'https://picsum.photos/40/40?random=5' },
];

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', grade: '', status: 'active' });

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.includes(searchTerm)
  );

  const handleOpenModal = (student?: Student) => {
    if (student) {
      setEditingId(student.id);
      setFormData({ name: student.name, grade: student.grade, status: student.status });
    } else {
      setEditingId(null);
      setFormData({ name: '', grade: '', status: 'active' });
    }
    setIsModalOpen(true);
  };

  const handleSaveStudent = () => {
    if (!formData.name || !formData.grade) return;
    
    if (editingId) {
      // Update existing student
      setStudents(students.map(s => 
        s.id === editingId 
          ? { ...s, name: formData.name, grade: formData.grade, status: formData.status as any }
          : s
      ));
    } else {
      // Add new student
      const student: Student = {
        id: (1000 + students.length + 1).toString(),
        name: formData.name,
        grade: formData.grade,
        status: formData.status as any,
        attendanceRate: 100,
        gpa: 0.0,
        avatarUrl: `https://picsum.photos/40/40?random=${students.length + 10}`
      };
      setStudents([student, ...students]);
    }

    setIsModalOpen(false);
    setFormData({ name: '', grade: '', status: 'active' });
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الطالب نهائياً؟')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + 
      "رقم الطالب,الاسم,الصاف,نسبة الحضور,المعدل,الحالة\n" +
      students.map(s => `${s.id},"${s.name}","${s.grade}",${s.attendanceRate}%,${s.gpa},${s.status}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "school_students_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">إدارة الطلاب</h2>
          <p className="text-gray-500">عدد الطلاب الكلي: {students.length}</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 transition shadow-lg shadow-primary/30"
        >
          <Plus size={20} />
          <span>طالب جديد</span>
        </button>
      </div>

      {/* Search & Toolbar */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="بحث باسم الطالب أو الرقم الأكاديمي..." 
              className="w-full pl-4 pr-10 py-2 bg-slate-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 text-gray-600 hover:bg-slate-50">
                <Filter size={18} />
                <span>تصفية</span>
            </button>
            <button 
                onClick={handleExport}
                className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 text-gray-600 hover:bg-slate-50 hover:text-primary transition"
            >
                <Download size={18} />
                <span>تصدير</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 text-gray-600 text-sm font-semibold">
              <tr>
                <th className="px-6 py-4">الطالب</th>
                <th className="px-6 py-4">الصف</th>
                <th className="px-6 py-4">نسبة الحضور</th>
                <th className="px-6 py-4">المعدل (GPA)</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={student.avatarUrl} alt={student.name} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                      <div>
                        <p className="font-bold text-gray-800">{student.name}</p>
                        <p className="text-xs text-gray-500">#{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{student.grade}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500" style={{ width: `${student.attendanceRate}%` }}></div>
                        </div>
                        <span className="text-sm font-medium">{student.attendanceRate}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-800">{student.gpa}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold
                      ${student.status === 'active' ? 'bg-green-100 text-green-700' : 
                        student.status === 'absent' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}
                    `}>
                      {student.status === 'active' ? 'نشط' : student.status === 'absent' ? 'غائب' : 'موقوف'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenModal(student)}
                        className="text-gray-400 hover:text-primary p-1 rounded-full hover:bg-gray-100 transition"
                        title="تعديل"
                      >
                          <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(student.id)}
                        className="text-gray-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition"
                        title="حذف"
                      >
                          <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
             <div className="text-center py-10 text-gray-500">لا يوجد نتائج مطابقة للبحث</div>
          )}
        </div>
      </div>

      {/* Add/Edit Student Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-gray-800">
                {editingId ? 'تعديل بيانات الطالب' : 'إضافة طالب جديد'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">اسم الطالب</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الصف الدراسي</label>
                <input 
                  type="text" 
                  placeholder="مثال: 10-A"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                  value={formData.grade}
                  onChange={e => setFormData({...formData, grade: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الحالة</label>
                <select 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none bg-white"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option value="active">نشط</option>
                  <option value="absent">غائب</option>
                  <option value="suspended">موقوف</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3 bg-slate-50">
              <button 
                onClick={handleSaveStudent}
                disabled={!formData.name || !formData.grade}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-secondary transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                <Check size={18} />
                {editingId ? 'حفظ التعديلات' : 'إضافة الطالب'}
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

export default Students;
