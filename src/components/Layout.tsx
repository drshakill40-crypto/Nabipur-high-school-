import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { useState, useEffect } from 'react';
import { settingsService } from '../lib/db';
import { SchoolSettings } from '../types';

export default function Layout() {
  const [settings, setSettings] = useState<SchoolSettings | null>(null);

  useEffect(() => {
    return settingsService.subscribe(setSettings);
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-900 transition-colors">
      <Navbar />
      
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Top Header Placeholder (Matches Design) */}
        <header className="hidden md:flex h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 items-center justify-between px-8 sticky top-0 z-40 transition-colors shadow-sm">
           <div className="flex items-center gap-4">
              <h2 className="text-lg font-bold text-slate-700 dark:text-slate-200 font-bangla">স্বাগতম, {settings?.schoolName || 'নবীপুর স্কুল'} পোর্টালে</h2>
              <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-[10px] px-2 py-1 rounded-full font-bold font-bangla uppercase tracking-wider">সেশন {settings?.session || '২০২৬'}</span>
           </div>
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-slate-400 text-sm font-bangla">
                 {new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
           </div>
        </header>

        <main className="flex-grow p-4 md:p-8 w-full max-w-7xl mx-auto">
          <Outlet />
        </main>

        <footer className="bg-white dark:bg-slate-800 py-12 px-8 border-t border-slate-100 dark:border-slate-700 transition-colors">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-school-blue-dark dark:text-blue-400 font-bangla">{settings?.schoolName || 'নবীপুর উচ্চ বিদ্যালয়'}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bangla leading-relaxed">
                {settings?.principalMessage?.substring(0, 100) || 'একটি সুন্দর ও সমৃদ্ধ ভবিষ্যৎ গড়ার লক্ষ্যে আমরা অঙ্গীকারবদ্ধ।'}...
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest font-bangla">যোগাযোগ</h3>
              <div className="text-slate-500 dark:text-slate-400 text-sm space-y-3 font-bangla">
                <p className="flex items-center gap-2">📍 {settings?.address || 'নবীপুর, ব্রাহ্মণবাড়িয়া'}</p>
                <p className="flex items-center gap-2">📞 {settings?.mobile || '০১৭XXXXXXXX'}</p>
                <p className="flex items-center gap-2">✉️ {settings?.email || 'nabipurhighschool@gmail.com'}</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest font-bangla">গুরুত্বপূর্ণ লিংক</h3>
              <ul className="text-slate-500 dark:text-slate-400 text-sm space-y-2 font-bangla">
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">শিক্ষা বোর্ড</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">ডিজিটাল হাজিরা</a></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-50 dark:border-slate-700/50 text-center text-slate-400 text-[10px] uppercase tracking-widest font-bangla">
            © {new Date().getFullYear()} {settings?.schoolName || 'নবীপুর উচ্চ বিদ্যালয়'} | Design by AIS
          </div>
        </footer>
      </div>
    </div>
  );
}
