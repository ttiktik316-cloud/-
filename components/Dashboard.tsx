
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, GraduationCap, Calendar, TrendingUp, Download } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { title: 'الطلاب', value: '1,234', icon: Users, color: 'bg-blue-500' },
    { title: 'المعلمين', value: '86', icon: GraduationCap, color: 'bg-green-500' },
    { title: 'نسبة الحضور', value: '94%', icon: Calendar, color: 'bg-purple-500' },
    { title: 'الإيرادات', value: '$45K', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  const attendanceData = [
    { name: 'الأحد', present: 95, absent: 5 },
    { name: 'الاثنين', present: 92, absent: 8 },
    { name: 'الثلاثاء', present: 96, absent: 4 },
    { name: 'الأربعاء', present: 88, absent: 12 },
    { name: 'الخميس', present: 90, absent: 10 },
  ];

  const performanceData = [
    { name: 'ممتاز', value: 400 },
    { name: 'جيد جداً', value: 300 },
    { name: 'جيد', value: 300 },
    { name: 'مقبول', value: 200 },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  const handleExport = () => {
    // Prepare CSV content
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // BOM for Arabic support
    
    // Title
    csvContent += "تقرير لوحة القيادة الشامل\n\n";

    // Section 1: General Stats
    csvContent += "أولاً: الإحصائيات العامة\n";
    csvContent += "المؤشر,القيمة\n";
    stats.forEach(stat => {
        csvContent += `${stat.title},"${stat.value}"\n`;
    });

    // Section 2: Attendance
    csvContent += "\nثانياً: سجل الحضور الأسبوعي\n";
    csvContent += "اليوم,عدد الحضور,عدد الغياب\n";
    attendanceData.forEach(row => {
        csvContent += `${row.name},${row.present},${row.absent}\n`;
    });

    // Section 3: Performance
    csvContent += "\nثالثاً: توزيع الأداء الأكاديمي\n";
    csvContent += "التقدير,عدد الطلاب\n";
    performanceData.forEach(row => {
        csvContent += `${row.name},${row.value}\n`;
    });

    // Create download link
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    const date = new Date().toISOString().split('T')[0];
    link.setAttribute("download", `dashboard_report_${date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">لوحة التحكم العامة</h2>
          <p className="text-gray-500">نظرة عامة على أداء المدرسة اليوم</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={handleExport}
             className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-secondary transition text-sm flex items-center gap-2"
           >
             <Download size={16} />
             تصدير تقرير
           </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition">
                    <div className={`${stat.color} p-4 rounded-xl text-white shadow-lg shadow-gray-200`}>
                        <Icon size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                        <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                    </div>
                </div>
            )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">إحصائيات الحضور الأسبوعي</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{fill: '#f3f4f6'}}
                />
                <Bar dataKey="present" name="حضور" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Student Performance */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">توزيع الأداء الأكاديمي</h3>
          <div className="h-64 w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={performanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-sm text-gray-600 mt-2">
              {performanceData.map((entry, index) => (
                  <div key={index} className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index]}}></div>
                      {entry.name}
                  </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
