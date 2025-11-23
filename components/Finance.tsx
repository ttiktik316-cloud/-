
import React, { useState, useMemo } from 'react';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, AlertCircle, Search, ArrowUpRight, ArrowDownLeft, Download, Trash2, Eye, Plus, X, Check, Edit2, Printer, Calendar, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Transaction {
  id: number;
  type: 'income' | 'expense';
  category: string;
  desc: string;
  date: string;
  amount: number;
  status: 'completed' | 'pending';
  ref: string;
}

const Finance: React.FC = () => {
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [viewingTransaction, setViewingTransaction] = useState<Transaction | null>(null);
  
  // Initial Data
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, type: 'income', category: 'رسوم دراسية', desc: 'دفعة قسط أول - أحمد محمد', date: '2024-02-20', amount: 5000, status: 'completed', ref: '#INV-001' },
    { id: 2, type: 'expense', category: 'صيانة', desc: 'صيانة دورية للحافلات', date: '2024-02-19', amount: 1200, status: 'completed', ref: '#EXP-042' },
    { id: 3, type: 'income', category: 'كتب مدرسية', desc: 'بيع كتب - سارة خالد', date: '2024-02-18', amount: 300, status: 'completed', ref: '#INV-002' },
    { id: 4, type: 'expense', category: 'مستلزمات', desc: 'أوراق وأحبار للطابعات', date: '2024-02-18', amount: 450, status: 'pending', ref: '#EXP-043' },
    { id: 5, type: 'income', category: 'رسوم دراسية', desc: 'دفعة كاملة - يوسف إبراهيم', date: '2024-02-17', amount: 5000, status: 'completed', ref: '#INV-003' },
    { id: 6, type: 'expense', category: 'رواتب', desc: 'مكافآت المعلمين', date: '2024-02-15', amount: 2500, status: 'completed', ref: '#SAL-009' },
    { id: 7, type: 'income', category: 'تبرعات', desc: 'تبرع لتطوير المختبر', date: '2024-02-14', amount: 10000, status: 'completed', ref: '#DON-001' },
  ]);

  // Form State
  const [formData, setFormData] = useState<{
    type: 'income' | 'expense';
    category: string;
    desc: string;
    amount: string;
    date: string;
    status: 'completed' | 'pending';
  }>({
    type: 'income',
    category: '',
    desc: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    status: 'completed'
  });

  // Calculate Stats Dynamically
  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income' && t.status === 'completed').reduce((acc, curr) => acc + curr.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense' && t.status === 'completed').reduce((acc, curr) => acc + curr.amount, 0);
    const pending = transactions.filter(t => t.status === 'pending').reduce((acc, curr) => acc + curr.amount, 0);
    return { income, expense, pending };
  }, [transactions]);

  // Dynamic Chart Data (Last 6 Months)
  const chartData = useMemo(() => {
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const today = new Date();
    const data = [];
    
    for (let i = 5; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const monthIndex = d.getMonth();
        const year = d.getFullYear();
        const monthName = months[monthIndex];
        const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`; // YYYY-MM prefix
        
        const income = transactions
            .filter(t => t.date.startsWith(monthKey) && t.type === 'income' && t.status === 'completed')
            .reduce((sum, t) => sum + t.amount, 0);
            
        const expense = transactions
            .filter(t => t.date.startsWith(monthKey) && t.type === 'expense' && t.status === 'completed')
            .reduce((sum, t) => sum + t.amount, 0);
            
        data.push({ name: monthName, income, expense });
    }
    return data;
  }, [transactions]);

  const filteredTransactions = transactions.filter(t => {
    const matchesType = filterType === 'all' || t.type === filterType;
    const matchesSearch = t.desc.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.ref.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  const handleOpenModal = (tx?: Transaction) => {
    if (tx) {
        setEditingId(tx.id);
        setFormData({
            type: tx.type,
            category: tx.category,
            desc: tx.desc,
            amount: tx.amount.toString(),
            date: tx.date,
            status: tx.status
        });
    } else {
        setEditingId(null);
        setFormData({
            type: 'income',
            category: 'رسوم دراسية',
            desc: '',
            amount: '',
            date: new Date().toISOString().split('T')[0],
            status: 'completed'
        });
    }
    setIsModalOpen(true);
  };

  const handleSaveTransaction = () => {
      if (!formData.amount || !formData.desc) return;

      if (editingId) {
          // Update existing
          setTransactions(transactions.map(t => 
              t.id === editingId 
                ? { 
                    ...t, 
                    type: formData.type, 
                    category: formData.category, 
                    desc: formData.desc, 
                    amount: parseFloat(formData.amount), 
                    date: formData.date, 
                    status: formData.status,
                    ref: t.ref // Keep original ref
                  }
                : t
          ));
      } else {
          // Add new
          const newTx: Transaction = {
              id: Date.now(),
              type: formData.type,
              category: formData.category,
              desc: formData.desc,
              amount: parseFloat(formData.amount),
              date: formData.date,
              status: formData.status,
              ref: `#${formData.type === 'income' ? 'INV' : 'EXP'}-${Math.floor(1000 + Math.random() * 9000)}`
          };
          setTransactions([newTx, ...transactions]);
      }

      setIsModalOpen(false);
      setEditingId(null);
  };

  const handleDelete = (id: number) => {
      if(window.confirm('هل أنت متأكد من حذف هذا السجل المالي؟')) {
          setTransactions(transactions.filter(t => t.id !== id));
      }
  }

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + 
      "رقم المعاملة,النوع,الفئة,الوصف,التاريخ,المبلغ,الحالة,المرجع\n" +
      transactions.map(t => `${t.id},${t.type},"${t.category}","${t.desc}",${t.date},${t.amount},${t.status},${t.ref}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "financial_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const categories = {
      income: ['رسوم دراسية', 'كتب مدرسية', 'زي مدرسي', 'تبرعات', 'منح حكومية', 'أخرى'],
      expense: ['رواتب', 'صيانة', 'فواتير (كهرباء/مياه)', 'مستلزمات تعليمية', 'تسويق', 'أخرى']
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">الإدارة المالية</h2>
            <p className="text-gray-500">نظام شامل لتسجيل ومتابعة الإيرادات والمصروفات</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={handleExport}
                className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-slate-50 transition flex items-center gap-2 text-sm font-medium"
            >
                <Download size={18} />
                تصدير
            </button>
            <button 
                onClick={() => handleOpenModal()}
                className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-secondary transition flex items-center gap-2 text-sm font-medium"
            >
                <Plus size={18} />
                تسجيل معاملة
            </button>
        </div>
      </div>

      {/* Stats Cards - Dynamic */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                    <TrendingUp size={24} />
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">إيرادات</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-800">${stats.income.toLocaleString()}</h3>
            <p className="text-gray-500 text-sm">إجمالي الدخل المحصل</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                    <TrendingDown size={24} />
                </div>
                <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">مصروفات</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-800">${stats.expense.toLocaleString()}</h3>
            <p className="text-gray-500 text-sm">إجمالي المصروفات المدفوعة</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                    <AlertCircle size={24} />
                </div>
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">الصنافي (الرصيد)</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-800">${(stats.income - stats.expense).toLocaleString()}</h3>
            <p className="text-gray-500 text-sm">الرصيد الصافي المتاح</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Calendar size={20} className="text-primary" />
                تحليل الإيرادات والمصروفات (آخر 6 أشهر)
            </h3>
        </div>
        <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
                    <Tooltip 
                        contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}} 
                        cursor={{fill: '#f8fafc'}}
                    />
                    <Legend />
                    <Bar dataKey="income" name="الإيرادات" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                    <Bar dataKey="expense" name="المصروفات" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
         {/* Toolbar */}
         <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <CreditCard size={20} className="text-primary" />
                سجل المعاملات
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                {/* Filter Tabs */}
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button 
                        onClick={() => setFilterType('all')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${filterType === 'all' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        الكل
                    </button>
                    <button 
                        onClick={() => setFilterType('income')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${filterType === 'income' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        إيرادات
                    </button>
                    <button 
                        onClick={() => setFilterType('expense')}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${filterType === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        مصروفات
                    </button>
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                        type="text" 
                        placeholder="بحث برقم المرجع أو الوصف..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-4 pr-9 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-full sm:w-48"
                    />
                </div>
            </div>
         </div>

         {/* Table */}
         <div className="overflow-x-auto">
             <table className="w-full text-right">
                 <thead className="bg-gray-50 text-gray-600 text-xs font-bold uppercase tracking-wider">
                     <tr>
                         <th className="px-6 py-4">المعاملة</th>
                         <th className="px-6 py-4">الفئة</th>
                         <th className="px-6 py-4">التاريخ</th>
                         <th className="px-6 py-4">المبلغ</th>
                         <th className="px-6 py-4">الحالة</th>
                         <th className="px-6 py-4">إجراءات</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                     {filteredTransactions.map((tx) => (
                         <tr key={tx.id} className="hover:bg-slate-50 transition group">
                             <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                     <div className={`p-2 rounded-full ${tx.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                         {tx.type === 'income' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                                     </div>
                                     <div>
                                         <p className="font-bold text-gray-800 text-sm">{tx.desc}</p>
                                         <p className="text-xs text-gray-400 font-mono">{tx.ref}</p>
                                     </div>
                                 </div>
                             </td>
                             <td className="px-6 py-4 text-sm text-gray-600">{tx.category}</td>
                             <td className="px-6 py-4 text-sm text-gray-600 dir-ltr text-right">{tx.date}</td>
                             <td className="px-6 py-4">
                                 <span className={`font-bold text-sm ${tx.type === 'income' ? 'text-green-600' : 'text-gray-800'}`}>
                                     {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                                 </span>
                             </td>
                             <td className="px-6 py-4">
                                 <span className={`text-xs font-bold px-2.5 py-1 rounded-full
                                     ${tx.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}
                                 `}>
                                     {tx.status === 'completed' ? 'مكتمل' : 'معلق'}
                                 </span>
                             </td>
                             <td className="px-6 py-4 text-center">
                                 <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                     <button 
                                        onClick={() => setViewingTransaction(tx)}
                                        className="text-gray-400 hover:text-blue-500 p-1.5 rounded-full hover:bg-blue-50 transition"
                                        title="عرض الفاتورة"
                                     >
                                         <Eye size={18} />
                                     </button>
                                     <button 
                                        onClick={() => handleOpenModal(tx)}
                                        className="text-gray-400 hover:text-primary p-1.5 rounded-full hover:bg-slate-100 transition"
                                        title="تعديل"
                                     >
                                         <Edit2 size={18} />
                                     </button>
                                     <button 
                                        onClick={() => handleDelete(tx.id)}
                                        className="text-gray-400 hover:text-red-500 p-1.5 rounded-full hover:bg-red-50 transition"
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
             {filteredTransactions.length === 0 && (
                 <div className="p-8 text-center text-gray-500 text-sm">
                     لا توجد معاملات مطابقة للبحث.
                 </div>
             )}
         </div>
      </div>

        {/* Add/Edit Transaction Modal */}
        {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-slate-50">
                        <h3 className="text-lg font-bold text-gray-800">
                            {editingId ? 'تعديل المعاملة المالية' : 'تسجيل معاملة جديدة'}
                        </h3>
                        <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                            <X size={24} />
                        </button>
                    </div>
                    
                    <div className="p-6 space-y-4">
                        {/* Transaction Type Switch */}
                        <div className="flex bg-gray-100 p-1 rounded-xl mb-4">
                            <button 
                                onClick={() => setFormData({...formData, type: 'income', category: categories.income[0]})}
                                className={`flex-1 py-2 rounded-lg text-sm font-bold transition flex items-center justify-center gap-2
                                    ${formData.type === 'income' ? 'bg-green-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}
                                `}
                            >
                                <ArrowDownLeft size={18} />
                                إيراد (دخل)
                            </button>
                            <button 
                                onClick={() => setFormData({...formData, type: 'expense', category: categories.expense[0]})}
                                className={`flex-1 py-2 rounded-lg text-sm font-bold transition flex items-center justify-center gap-2
                                    ${formData.type === 'expense' ? 'bg-red-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}
                                `}
                            >
                                <ArrowUpRight size={18} />
                                مصروف (خرج)
                            </button>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">المبلغ</label>
                            <div className="relative">
                                <DollarSign size={16} className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-400" />
                                <input 
                                    type="number" 
                                    placeholder="0.00"
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none font-bold text-lg dir-ltr text-right"
                                    value={formData.amount}
                                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الوصف</label>
                            <input 
                                type="text" 
                                placeholder="مثال: رسوم الطالب فلان / صيانة مكيفات"
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                                value={formData.desc}
                                onChange={(e) => setFormData({...formData, desc: e.target.value})}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">التصنيف</label>
                                <select 
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none bg-white"
                                    value={formData.category}
                                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                                >
                                    {(formData.type === 'income' ? categories.income : categories.expense).map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">التاريخ</label>
                                <div className="relative">
                                    <input 
                                        type="date" 
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none bg-white"
                                        value={formData.date}
                                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">حالة الدفع</label>
                            <select 
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none bg-white"
                                value={formData.status}
                                onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                            >
                                <option value="completed">مكتمل (تم الدفع)</option>
                                <option value="pending">معلق (تحت الإجراء)</option>
                            </select>
                        </div>
                    </div>

                    <div className="p-6 border-t border-gray-100 flex gap-3 bg-slate-50">
                        <button 
                            onClick={handleSaveTransaction}
                            className={`flex-1 py-2 rounded-lg text-white transition flex items-center justify-center gap-2
                                ${formData.type === 'income' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
                            `}
                        >
                            <Check size={18} />
                            {editingId ? 'حفظ التغييرات' : 'حفظ المعاملة'}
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

        {/* Invoice View Modal */}
        {viewingTransaction && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm print:bg-white">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in duration-200 print:shadow-none print:w-full">
                    <div className="bg-slate-900 text-white p-6 flex justify-between items-start print:bg-white print:text-black print:border-b">
                        <div>
                            <h2 className="text-xl font-bold">إيصال معاملة مالية</h2>
                            <p className="text-slate-400 text-sm mt-1 print:text-gray-600">مدرسة المستقبل النموذجية</p>
                        </div>
                        <div className="text-left">
                            <p className="font-mono text-sm opacity-80">{viewingTransaction.ref}</p>
                            <p className="text-xs opacity-60 mt-1">{viewingTransaction.date}</p>
                        </div>
                    </div>
                    
                    <div className="p-8 space-y-6">
                        <div className="text-center py-6 border-b border-gray-100 border-dashed">
                            <p className="text-gray-500 text-sm mb-2">المبلغ الإجمالي</p>
                            <h3 className={`text-4xl font-bold ${viewingTransaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                ${viewingTransaction.amount.toLocaleString()}
                            </h3>
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-2
                                ${viewingTransaction.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}
                            `}>
                                {viewingTransaction.status === 'completed' ? 'مدفوع بالكامل' : 'معلق'}
                            </span>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">نوع المعاملة</span>
                                <span className="font-bold text-gray-800">
                                    {viewingTransaction.type === 'income' ? 'إيراد (قبض)' : 'مصروف (صرف)'}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">التصنيف</span>
                                <span className="font-bold text-gray-800">{viewingTransaction.category}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">الوصف</span>
                                <span className="font-bold text-gray-800">{viewingTransaction.desc}</span>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-lg border border-gray-100 text-xs text-gray-500 text-center leading-relaxed">
                            هذا سند إلكتروني تم إصداره تلقائياً من النظام المالي للمدرسة. لا يحتاج إلى توقيع في حال وجود الختم الرقمي.
                        </div>
                    </div>

                    <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3 print:hidden">
                        <button 
                            onClick={() => window.print()}
                            className="flex-1 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-lg hover:bg-gray-100 transition flex items-center justify-center gap-2"
                        >
                            <Printer size={18} />
                            طباعة
                        </button>
                        <button 
                            onClick={() => setViewingTransaction(null)}
                            className="flex-1 bg-primary text-white py-2.5 rounded-lg hover:bg-secondary transition"
                        >
                            إغلاق
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default Finance;
