
import React, { useState } from 'react';
import { Book, Search, Filter, Download, Star, Video, Headphones, FileText, Heart, Clock, PlayCircle } from 'lucide-react';

const DigitalLibrary: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const resources = [
    { id: 1, title: 'أساسيات الفيزياء الحديثة', author: 'د. أحمد زويل', type: 'book', category: 'Science', rating: 4.9, views: '1.2k', cover: 'bg-gradient-to-br from-blue-500 to-cyan-400' },
    { id: 2, title: 'تاريخ الأدب العربي', author: 'حنا الفاخوري', type: 'book', category: 'Literature', rating: 4.5, views: '850', cover: 'bg-gradient-to-br from-amber-500 to-orange-400' },
    { id: 3, title: 'شرح النظرية النسبية', author: 'قناة العلوم', type: 'video', category: 'Physics', rating: 4.8, views: '5k', cover: 'bg-slate-800' },
    { id: 4, title: 'مقدمة في الكيمياء العضوية', author: 'جابر بن حيان', type: 'book', category: 'Chemistry', rating: 4.7, views: '2.1k', cover: 'bg-gradient-to-br from-emerald-500 to-green-400' },
    { id: 5, title: 'تعلم الإنجليزية في ساعة', author: 'معهد اللغات', type: 'audio', category: 'Languages', rating: 4.6, views: '3.4k', cover: 'bg-gradient-to-br from-purple-500 to-pink-400' },
    { id: 6, title: 'الذكاء الاصطناعي ومستقبله', author: 'OpenAI Paper', type: 'article', category: 'Technology', rating: 5.0, views: '10k', cover: 'bg-gray-100' },
  ];

  const filteredResources = resources.filter(item => {
      const matchesTab = activeTab === 'All' || item.category === activeTab || (activeTab === 'Videos' && item.type === 'video');
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
  });

  const categories = ['All', 'Science', 'Literature', 'Languages', 'Technology'];

  const handleAction = (title: string, action: string) => {
      alert(`جاري ${action}: ${title}`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
        
        {/* Hero Section */}
        <div className="relative bg-gray-900 rounded-3xl overflow-hidden shadow-xl text-white">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent opacity-90"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay"></div>
            
            <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-4 max-w-lg">
                    <span className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">كتاب الشهر</span>
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight">الكون في قشرة جوز</h1>
                    <p className="text-gray-200 text-lg">استكشف أسرار الكون والفيزياء النظرية في هذه الرحلة الممتعة مع ستيفن هوكينج. متاح الآن للقراءة الرقمية.</p>
                    <div className="flex gap-4 pt-2">
                        <button className="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg flex items-center gap-2">
                            <Book size={20} />
                            اقرأ الآن
                        </button>
                        <button className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-3 rounded-xl font-bold hover:bg-white/30 transition flex items-center gap-2">
                            <Heart size={20} />
                            إضافة للمفضلة
                        </button>
                    </div>
                </div>
                <div className="hidden md:block w-48 h-72 bg-white shadow-2xl rotate-3 rounded-lg border-4 border-white/10 overflow-hidden transform hover:rotate-0 transition duration-500">
                    <div className="w-full h-full bg-blue-900 flex items-center justify-center text-center p-4">
                        <span className="font-serif text-2xl text-blue-100">Universe in a Nutshell</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm sticky top-0 z-10">
             <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                {categories.map(cat => (
                    <button 
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition
                            ${activeTab === cat 
                                ? 'bg-primary text-white shadow-md' 
                                : 'text-gray-500 hover:bg-slate-50 hover:text-gray-900'}
                        `}
                    >
                        {cat === 'All' ? 'الكل' : cat}
                    </button>
                ))}
             </div>

             <div className="relative w-full md:w-80">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="ابحث عن عنوان، مؤلف، أو موضوع..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition"
                />
             </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredResources.map(item => (
                <div key={item.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col h-full">
                    {/* Cover Area */}
                    <div className={`h-48 ${item.cover} relative p-4 flex flex-col justify-between`}>
                        <div className="flex justify-between items-start">
                            <span className="bg-black/20 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
                                {item.type === 'video' ? <Video size={10} /> : item.type === 'audio' ? <Headphones size={10} /> : <Book size={10} />}
                                {item.category}
                            </span>
                            <button className="text-white/70 hover:text-white transition bg-black/20 p-1.5 rounded-full backdrop-blur-md">
                                <Heart size={16} />
                            </button>
                        </div>
                        
                        {item.type === 'video' && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:scale-110 transition cursor-pointer">
                                    <PlayCircle size={32} fill="currentColor" className="opacity-90" />
                                </div>
                            </div>
                        )}

                        {item.type !== 'video' && (
                            <div className="self-center transform group-hover:scale-105 transition duration-500 shadow-2xl">
                                {item.type === 'book' ? <Book size={64} className="text-white drop-shadow-lg" /> : <FileText size={64} className="text-white drop-shadow-lg" />}
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1 flex flex-col">
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1 group-hover:text-primary transition">{item.title}</h3>
                            <p className="text-sm text-gray-500 mb-3">{item.author}</p>
                        </div>
                        
                        <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 pt-4 border-t border-gray-50">
                            <div className="flex items-center gap-1">
                                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                <span className="text-gray-700 font-bold">{item.rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock size={14} />
                                <span>{item.views} مشاهدة</span>
                            </div>
                        </div>

                        <div className="flex gap-2">
                             <button 
                                onClick={() => handleAction(item.title, 'فتح')}
                                className="flex-1 bg-slate-50 hover:bg-primary hover:text-white text-gray-700 py-2.5 rounded-xl font-medium text-sm transition shadow-sm"
                             >
                                {item.type === 'video' ? 'مشاهدة' : 'قراءة'}
                             </button>
                             <button 
                                onClick={() => handleAction(item.title, 'تحميل')}
                                className="px-3 bg-slate-50 hover:bg-slate-100 text-gray-500 hover:text-primary rounded-xl transition border border-transparent hover:border-gray-200"
                                title="تحميل"
                             >
                                <Download size={18} />
                             </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
        {filteredResources.length === 0 && (
             <div className="text-center py-20">
                 <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                     <Search size={32} className="text-gray-300" />
                 </div>
                 <h3 className="text-gray-500 font-medium">لا توجد نتائج مطابقة للبحث</h3>
                 <button onClick={() => {setActiveTab('All'); setSearchQuery('')}} className="text-primary text-sm mt-2 hover:underline">إعادة تعيين الفلاتر</button>
             </div>
        )}
    </div>
  );
};

export default DigitalLibrary;
