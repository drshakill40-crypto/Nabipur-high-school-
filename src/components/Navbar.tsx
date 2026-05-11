import { Link, useLocation } from 'react-router-dom';
import { Home, Bell, Calendar, BookOpen, Users, Image as ImageIcon, ShieldCheck, Menu, X, Sun, Moon, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { settingsService } from '../lib/db';
import { SchoolSettings } from '../types';

const navItems = [
  { name: 'ড্যাশবোর্ড', path: '/', icon: Home },
  { name: 'নোটিশ বোর্ড', path: '/notices', icon: Bell },
  { name: 'ক্লাস রুটিন', path: '/routine', icon: Calendar },
  { name: 'পরীক্ষার ফলাফল', path: '/results', icon: BookOpen },
  { name: 'শিক্ষক পরিচিতি', path: '/teachers', icon: Users },
  { name: 'ছবিঘর', path: '/gallery', icon: ImageIcon },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [settings, setSettings] = useState<SchoolSettings | null>(null);
  const location = useLocation();

  useEffect(() => {
    return settingsService.subscribe(setSettings);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <>
      {/* Mobile Top Bar */}
      <nav className="md:hidden sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 h-16 flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-sm">ন</div>
          <span className="text-blue-900 dark:text-blue-400 font-bold text-sm font-bangla">{settings?.schoolName || 'নবীপুর স্কুল'}</span>
        </Link>
        <div className="flex items-center gap-2">
           <button onClick={() => setIsDark(!isDark)} className="p-2 text-gray-500">
             {isDark ? <Sun size={20} /> : <Moon size={20} />}
           </button>
           <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
             {isOpen ? <X size={28} /> : <Menu size={28} />}
           </button>
        </div>
      </nav>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex fixed top-0 left-0 h-full w-64 bg-school-blue-dark text-white flex-col z-50">
        <div className="p-6 flex items-center gap-3 border-b border-blue-800">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-900 font-bold text-xl">ন</div>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold leading-tight font-bangla">{settings?.schoolName || 'নবীপুর উচ্চ বিদ্যালয়'}</h1>
            <span className="text-[10px] text-blue-300 uppercase tracking-widest font-bangla">স্থাপিত: {settings?.establishedIn || '১৯৫৮'}</span>
          </div>
        </div>

        <nav className="flex-1 py-6 overflow-y-auto">
          <div className="px-6 py-2 text-[10px] uppercase text-blue-400 font-bold tracking-wider mb-2 font-bangla">প্রধান মেনু</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-6 py-3 transition-all text-sm font-bangla",
                  isActive 
                    ? "bg-school-blue-accent border-r-4 border-white text-white opacity-100" 
                    : "hover:bg-school-blue-accent text-white opacity-70 hover:opacity-100"
                )}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto border-t border-blue-800">
          <div className="flex items-center justify-between mb-4 px-2">
             <span className="text-xs text-blue-300 font-bangla">ডার্ক মুড</span>
             <button 
                onClick={() => setIsDark(!isDark)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-800 transition-colors"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
          </div>
          <Link
            to="/admin"
            className="flex items-center gap-3 bg-school-blue-accent p-3 rounded-lg hover:shadow-lg transition-all group lg:mb-2"
          >
            <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center text-[10px] font-bold">ADM</div>
            <div className="text-[11px]">
              <p className="font-semibold font-bangla">অ্যাডমিন প্যানেল</p>
              <p className="text-blue-400 group-hover:text-blue-300 transition-colors flex items-center gap-1 font-bangla">লগইন করুন <LogOut size={10} /></p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer Mapping */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-black/50" onClick={() => setIsOpen(false)}>
           <div 
             className="w-64 h-full bg-blue-900 text-white animate-in slide-in-from-left duration-300"
             onClick={e => e.stopPropagation()}
           >
              <div className="p-6 border-b border-blue-800 flex justify-between items-center">
                 <div className="font-bold font-bangla">মেনু</div>
                 <X size={24} onClick={() => setIsOpen(false)} />
              </div>
              <nav className="py-4">
                 {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                       <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                             "flex items-center gap-3 px-6 py-4 text-sm font-bangla",
                             isActive ? "bg-blue-800 border-r-4 border-white" : "opacity-80"
                          )}
                       >
                          <Icon size={18} />
                          {item.name}
                       </Link>
                    )
                 })}
                 <Link to="/admin" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-6 py-4 text-sm font-bangla mt-4 bg-blue-800">
                    <ShieldCheck size={18} /> অ্যাডমিন প্যানেল
                 </Link>
              </nav>
           </div>
        </div>
      )}
    </>
  );
}
