
import React, { useState } from 'react';
import { Bus, MapPin, Navigation, Phone, Users, Clock, Plus, Fuel, Gauge, AlertTriangle, CheckCircle, Search, Download, Trash2, Edit2, X, Save, Check } from 'lucide-react';

interface BusData {
  id: number;
  plate: string;
  driver: string;
  route: string;
  status: 'active' | 'inactive' | 'maintenance';
  capacity: number;
  currentLoad: number;
  nextStop: string;
  eta: string;
  fuel: number;
  speed: number;
  location: string;
}

const Transport: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'active' | 'maintenance'>('all');
  const [notification, setNotification] = useState<string | null>(null);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    plate: '',
    driver: '',
    route: '',
    capacity: 45,
    status: 'active' as 'active' | 'inactive' | 'maintenance'
  });
  
  const INITIAL_BUSES: BusData[] = [
    { 
      id: 1, 
      plate: 'BUS-101', 
      driver: 'أحمد سعيد', 
      route: 'حي النخيل - حي المروج', 
      status: 'active', 
      capacity: 45, 
      currentLoad: 40,
      nextStop: 'شارع العليا', 
      eta: '5 د',
      fuel: 75,
      speed: 45,
      location: 'شارع الملك فهد'
    },
    { 
      id: 2, 
      plate: 'BUS-102', 
      driver: 'خالد عمر', 
      route: 'حي الياسمين - حي الصحافة', 
      status: 'inactive', 
      capacity: 45, 
      currentLoad: 0,
      nextStop: 'نهاية المسار', 
      eta: '--',
      fuel: 90,
      speed: 0,
      location: 'المواقف الرئيسية'
    },
    { 
      id: 3, 
      plate: 'BUS-103', 
      driver: 'محمد حسن', 
      route: 'حي الملك فهد - حي الواحة', 
      status: 'maintenance', 
      capacity: 45, 
      currentLoad: 0,
      nextStop: 'مركز الصيانة', 
      eta: '--',
      fuel: 20,
      speed: 0,
      location: 'الورشة المركزية'
    },
    { 
      id: 4, 
      plate: 'BUS-104', 
      driver: 'سالم الدوسري', 
      route: 'حي الملقا - حي العقيق', 
      status: 'active', 
      capacity: 45, 
      currentLoad: 32,
      nextStop: 'طريق أنس بن مالك', 
      eta: '12 د',
      fuel: 60,
      speed: 55,
      location: 'شارع التخصصي'
    },
    { 
      id: 5, 
      plate: 'BUS-105', 
      driver: 'سائق جديد', 
      route: 'حي العارض - حي النرجس', 
      status: 'active', 
      capacity: 50, 
      currentLoad: 0,
      nextStop: 'بداية المسار', 
      eta: '--',
      fuel: 100,
      speed: 0,
      location: 'الموقف الرئيسي'
    },
  ];

  const [buses, setBuses] = useState<BusData[]>(INITIAL_BUSES);

  const filteredBuses = filter === 'all' ? buses : buses.filter(b => b.status === filter);

  const stats = [
    { title: 'إجمالي الحافلات', value: buses.length, icon: Bus, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'حافلات نشطة', value: buses.filter(b => b.status === 'active').length, icon: Navigation, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'طلاب منقولين', value: buses.reduce((acc, b) => acc + b.currentLoad, 0), icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'تنبيهات الصيانة', value: buses.filter(b => b.status === 'maintenance').length, icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleTrack = (plate: string) => {
      alert(`جاري فتح الخريطة المباشرة للحافلة ${plate}...`);
  };

  const handleCall = (driver: string) => {
      alert(`جاري الاتصال بالسائق ${driver}...`);
  };

  const handleDelete = (id: number) => {
      if(window.confirm('هل أنت متأكد من إزالة هذه الحافلة من الأسطول؟')) {
          setBuses(buses.filter(b => b.id !== id));
          showNotification('تم حذف الحافلة من السجلات');
      }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + 
      "اللوحة,السائق,المسار,الحالة,السعة,الحمولة الحالية,الموقع\n" +
      buses.map(b => `${b.plate},"${b.driver}","${b.route}",${b.status},${b.capacity},${b.currentLoad},"${b.location}"`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transport_fleet_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenModal = (bus?: BusData) => {
    if (bus) {
      setEditingId(bus.id);
      setFormData({
        plate: bus.plate,
        driver: bus.driver,
        route: bus.route,
        capacity: bus.capacity,
        status: bus.status
      });
    } else {
      setEditingId(null);
      setFormData({
        plate: '',
        driver: '',
        route: '',
        capacity: 45,
        status: 'active'
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveBus = () => {
    if (!formData.plate || !formData.driver) return;

    if (editingId) {
      setBuses(buses.map(b => b.id === editingId ? { ...b, ...formData } : b));
      showNotification('تم تحديث بيانات الحافلة بنجاح');
    } else {
      const newBus: BusData = {
        id: Date.now(),
        ...formData,
        currentLoad: 0,
        nextStop: 'غير محدد',
        eta: '--',
        fuel: 100,
        speed: 0,
        location: 'المحطة الرئيسية'
      };
      setBuses([...buses, newBus]);
      showNotification('تم إضافة الحافلة الجديدة بنجاح');
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
       {/* Notification Toast */}
       {notification && (
        <div className="fixed bottom-6 left-6 z-50 bg-gray-800 text-white px-6 py-3 rounded-lg shadow-lg animate-in slide-in-from-bottom-5 flex items-center gap-2">
            <CheckCircle size={20} className="text-green-400" />
            <span>{notification}</span>
        </div>
       )}

       {/* Header & Actions */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">أسطول النقل المدرسي</h2>
            <p className="text-gray-500">مراقبة حية لحركة الحافلات وسلامة الطلاب</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={handleExport}
                className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-slate-50 transition flex items-center gap-2 shadow-sm"
            >
                <Download size={18} />
                تصدير الأسطول
            </button>
            <button 
                onClick={() => handleOpenModal()}
                className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-secondary transition flex items-center gap-2"
            >
                <Plus size={18} />
                إضافة حافلة
            </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-gray-500 text-xs font-medium mb-1">{stat.title}</p>
                        <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                        <Icon size={20} />
                    </div>
                </div>
              );
          })}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap
                ${filter === 'all' ? 'bg-gray-800 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}
            `}
        >
            الكل
        </button>
        <button 
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap flex items-center gap-2
                ${filter === 'active' ? 'bg-green-600 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50'}
            `}
        >
            <CheckCircle size={14} />
            في الخدمة
        </button>
        <button 
            onClick={() => setFilter('maintenance')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap flex items-center gap-2
                ${filter === 'maintenance' ? 'bg-orange-500 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-orange-50'}
            `}
        >
            <AlertTriangle size={14} />
            في الصيانة
        </button>
      </div>

      {/* Bus Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBuses.map(bus => (
            <div key={bus.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition duration-300">
                {/* Visual Header / Map Mockup */}
                <div className="h-40 bg-slate-100 relative overflow-hidden group-hover:bg-slate-200 transition">
                    {/* Mock Map Lines */}
                    <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)', backgroundSize: '20px 20px'}}></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                         <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl border-4 border-white
                            ${bus.status === 'active' ? 'bg-green-500 animate-pulse' : 
                              bus.status === 'maintenance' ? 'bg-orange-500' : 'bg-gray-400'}
                         `}>
                             <Bus size={32} className="text-white" />
                         </div>
                    </div>
                    
                    {/* Floating Status Badge */}
                    <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-md
                            ${bus.status === 'active' ? 'bg-green-500/90 text-white' : 
                              bus.status === 'maintenance' ? 'bg-orange-500/90 text-white' : 'bg-gray-500/90 text-white'}
                        `}>
                            {bus.status === 'active' ? 'نشط الآن' : bus.status === 'maintenance' ? 'صيانة' : 'متوقف'}
                        </span>
                    </div>

                    {/* Quick Action Overlay */}
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition backdrop-blur-[1px]">
                         <button 
                            onClick={() => handleTrack(bus.plate)}
                            className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold shadow-lg transform scale-90 group-hover:scale-100 transition flex items-center gap-2"
                         >
                             <MapPin size={18} className="text-red-500" />
                             تتبع مباشر
                         </button>
                    </div>
                </div>
                
                <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-bold text-gray-800">{bus.plate}</h3>
                            <p className="text-gray-500 text-sm">{bus.route}</p>
                        </div>
                        <div className="text-right">
                             <div className="flex items-center gap-1 text-gray-500 text-xs">
                                 <Users size={12} />
                                 <span>الحمولة</span>
                             </div>
                             <span className="font-bold text-gray-800">{bus.currentLoad}/{bus.capacity}</span>
                        </div>
                    </div>

                    {/* Live Telemetry */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-slate-50 p-2 rounded-lg flex items-center gap-3">
                            <div className="bg-white p-1.5 rounded-md shadow-sm text-blue-500">
                                <Gauge size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">السرعة</p>
                                <p className="text-sm font-bold text-gray-700">{bus.speed} كم/س</p>
                            </div>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg flex items-center gap-3">
                            <div className={`bg-white p-1.5 rounded-md shadow-sm ${bus.fuel < 30 ? 'text-red-500' : 'text-green-500'}`}>
                                <Fuel size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400">الوقود</p>
                                <p className="text-sm font-bold text-gray-700">{bus.fuel}%</p>
                            </div>
                        </div>
                    </div>

                    {bus.status === 'active' && (
                        <div className="bg-blue-50 rounded-lg p-3 border border-blue-100 mb-4">
                            <div className="flex justify-between items-center text-sm mb-1">
                                <span className="text-blue-700 font-medium flex items-center gap-1">
                                    <Clock size={14} />
                                    المحطة القادمة
                                </span>
                                <span className="bg-blue-200 text-blue-800 text-xs px-2 py-0.5 rounded font-bold">{bus.eta}</span>
                            </div>
                            <p className="text-gray-600 text-sm mr-5">{bus.nextStop}</p>
                        </div>
                    )}
                    
                    <div className="border-t border-gray-100 pt-4 flex gap-2">
                        <button 
                            onClick={() => handleCall(bus.driver)}
                            className="bg-white border border-gray-200 text-gray-700 p-2 rounded-lg hover:bg-slate-50 hover:text-primary transition"
                            title="اتصال بالسائق"
                        >
                            <Phone size={16} />
                        </button>
                        <button 
                            onClick={() => handleOpenModal(bus)}
                            className="flex-1 bg-white border border-gray-200 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 hover:text-primary transition flex items-center justify-center gap-2"
                        >
                            <Edit2 size={16} />
                            تعديل
                        </button>
                        <button 
                            onClick={() => handleDelete(bus.id)}
                            className="bg-red-50 border border-red-100 text-red-500 px-3 rounded-lg hover:bg-red-100 transition"
                            title="حذف من الخدمة"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>

      {/* Add/Edit Bus Modal */}
      {isModalOpen && (
        <div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-gray-800">
                {editingId ? 'تعديل بيانات الحافلة' : 'إضافة حافلة جديدة'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">رقم اللوحة</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                    value={formData.plate}
                    onChange={e => setFormData({...formData, plate: e.target.value})}
                    placeholder="BUS-XXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">اسم السائق</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                    value={formData.driver}
                    onChange={e => setFormData({...formData, driver: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">مسار الحافلة</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                    value={formData.route}
                    onChange={e => setFormData({...formData, route: e.target.value})}
                    placeholder="الحي أ - الحي ب"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">السعة</label>
                        <input 
                            type="number" 
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                            value={formData.capacity}
                            onChange={e => setFormData({...formData, capacity: parseInt(e.target.value) || 0})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">الحالة</label>
                        <select 
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none bg-white"
                            value={formData.status}
                            onChange={e => setFormData({...formData, status: e.target.value as any})}
                        >
                            <option value="active">نشط (في الخدمة)</option>
                            <option value="inactive">متوقف</option>
                            <option value="maintenance">في الصيانة</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex gap-3 bg-slate-50">
              <button 
                onClick={handleSaveBus}
                disabled={!formData.plate || !formData.driver}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-secondary transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Save size={18} />
                {editingId ? 'حفظ التعديلات' : 'إضافة الحافلة'}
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

export default Transport;
