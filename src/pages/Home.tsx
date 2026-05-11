import { motion } from 'motion/react';
import { ArrowLeft, Bell, Calendar, BookOpen, Users, Image as ImageIcon, CheckCircle2, Home as HomeIcon, Loader2, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { noticeService } from '../lib/db';
import { Notice } from '../types';
import { formatDate, cn } from '../lib/utils';
import { settingsService } from '../lib/db';
import { SchoolSettings } from '../types';

const quickStats = [
  { label: 'মোট শিক্ষার্থী', value: '৮৫০+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'অভিজ্ঞ শিক্ষক', value: '২৫+', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'শ্রেণীকক্ষ', value: '১৫', icon: HomeIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'বিভাগ', value: '৩', icon: BookOpen, color: 'text-orange-600', bg: 'bg-orange-50' },
];

const features = [
  { name: 'ভর্তি প্রক্রিয়া', desc: 'নতুন শিক্ষাবর্ষে ভর্তির যাবতীয় তথ্য ও ফরম ডাউনলোড করুন।', icon: ArrowLeft, path: '/notices', color: 'bg-blue-600' },
  { name: 'অনলাইন রেজাল্ট', desc: 'খুব সহজেই রোল নম্বর দিয়ে আপনার পরীক্ষার ফলাফল জানুন।', icon: BookOpen, path: '/results', color: 'bg-indigo-600' },
  { name: 'ক্লাস রুটিন', desc: 'প্রতিটি ক্লাসের বিষয়ভিত্তিক রুটিন ও সময়সূচী এখানে পাবেন।', icon: Calendar, path: '/routine', color: 'bg-cyan-600' },
  { name: 'ডিজিটাল নোটিশ', desc: 'বিদ্যালয়ের সকল জরুরি খবর ও আপডেট তাৎক্ষণিকভাবে জানুন।', icon: Bell, path: '/notices', color: 'bg-red-500' },
];

function NoticeListLimit({ limit }: { limit: number }) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return noticeService.subscribe((data) => {
      setNotices(data.slice(0, limit));
      setLoading(false);
    });
  }, [limit]);

  if (loading) return <div className="p-10 text-center"><Loader2 className="animate-spin inline-block text-blue-600" /></div>;
  if (notices.length === 0) return <div className="p-10 text-center text-gray-400 font-bangla">এখনো কোনো নোটিশ নেই</div>;

  return (
    <>
      {notices.map((notice) => (
        <Link key={notice.id} to="/notices" className="block p-6 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors border-l-4 border-transparent hover:border-blue-600">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/40 px-2 py-0.5 rounded-full uppercase tracking-widest">{notice.category}</span>
                <span className="text-[10px] text-gray-400 font-bangla">{formatDate(notice.date)}</span>
              </div>
              <h4 className="font-bold text-gray-900 dark:text-slate-100 font-bangla">{notice.title}</h4>
            </div>
            <ArrowLeft className="text-gray-300 rotate-180" size={18} />
          </div>
        </Link>
      ))}
    </>
  );
}

export default function Home() {
  const [settings, setSettings] = useState<SchoolSettings | null>(null);

  useEffect(() => {
    return settingsService.subscribe(setSettings);
  }, []);

  return (
    <div className="space-y-10 pb-20">
      {/* Hero Section */}
      <section className="relative h-[400px] rounded-[2.5rem] overflow-hidden flex items-center justify-center text-center p-8">
        <img 
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
          alt="School" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.55]"
        />
        <div className="relative z-10 max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
             <span className="text-blue-400 font-bold tracking-[0.3em] text-[10px] uppercase font-bangla">{settings?.schoolName || 'নবীপুর উচ্চ বিদ্যালয়'}</span>
             <h1 className="text-4xl md:text-6xl font-bold text-white font-bangla leading-tight uppercase">জ্ঞানের আলোয় আলোকিত</h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/notices" className="px-6 py-3 bg-white text-blue-900 rounded-full font-bold font-bangla hover:bg-blue-50 transition-all shadow-xl">নোটিশ দেখুন</Link>
            <Link to="/results" className="px-6 py-3 bg-blue-700/80 backdrop-blur-sm text-white rounded-full font-bold font-bangla border border-blue-400/30 hover:bg-blue-600 transition-all">ফলাফল অনুসন্ধান</Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all group"
            >
              <div className={cn("w-10 h-10 rounded-xl mb-3 flex items-center justify-center transition-transform group-hover:scale-110", stat.bg, stat.color)}>
                <Icon size={20} />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bangla mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-school-blue-dark dark:text-blue-400 font-bangla">{stat.value}</h3>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Latest Notices */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-bangla flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center text-blue-600">📋</span>
              সর্বশেষ নোটিশ
            </h2>
            <Link to="/notices" className="text-xs text-blue-600 font-bold hover:underline font-bangla uppercase tracking-wider">সকল নোটিশ</Link>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-50 dark:divide-slate-700/50">
               <NoticeListLimit limit={4} />
            </div>
          </div>
        </section>

        {/* Quick Actions / Sidebar Search */}
        <div className="space-y-8">
           <section className="bg-school-blue-dark text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full -mr-16 -mt-16 blur-2xl font-bangla"></div>
              <h3 className="font-bold mb-6 flex items-center gap-2 font-bangla">ফলাফল অনুসন্ধান</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-blue-300 opacity-60 uppercase font-bold tracking-widest block mb-2 font-bangla">রোল নম্বর</label>
                  <input type="text" placeholder="যেমন: ১০১" className="w-full bg-blue-800/50 border border-blue-700 rounded-xl px-4 py-3 text-sm placeholder:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all font-bangla" />
                </div>
                <div>
                  <label className="text-[10px] text-blue-300 opacity-60 uppercase font-bold tracking-widest block mb-2 font-bangla">শ্রেণী</label>
                  <select className="w-full bg-blue-800/50 border border-blue-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 font-bangla">
                    <option>দশম শ্রেণী</option>
                    <option>নবম শ্রেণী</option>
                    <option>অষ্টম শ্রেণী</option>
                  </select>
                </div>
                <Link to="/results" className="w-full bg-white text-blue-900 font-bold py-3 rounded-xl text-sm mt-2 hover:bg-blue-50 transition-all shadow-lg active:scale-95 font-bangla flex items-center justify-center">
                  ফলাফল দেখুন
                </Link>
              </div>
           </section>

           <section className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 p-8 shadow-sm">
             <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 font-bangla">অনলাইন গ্যালারি</h3>
             <div className="grid grid-cols-2 gap-3">
               {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-square bg-slate-100 dark:bg-slate-700 rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                     <img src={`https://images.unsplash.com/photo-1577891771500-1c050011b98b?q=80&w=200&auto=format&fit=crop`} alt="Gallery" className="w-full h-full object-cover" />
                  </div>
               ))}
               <Link to="/gallery" className="aspect-square bg-blue-50 dark:bg-blue-900/20 border-2 border-dashed border-blue-200 dark:border-blue-800 rounded-2xl flex flex-col items-center justify-center text-blue-400 text-center p-2 group cursor-pointer">
                  <ImageIcon className="text-xl mb-1 group-hover:scale-125 transition-transform" />
                  <span className="text-[10px] font-bold font-bangla uppercase tracking-wider">সবগুলো</span>
               </Link>
             </div>
           </section>
        </div>
      </div>

      {/* Featured Teachers / Principal Message */}
      <section className="bg-slate-100 dark:bg-slate-800/50 rounded-[3rem] p-4 md:p-10 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white font-bangla">আমাদের গৌরব মন্ডিত শিক্ষকবৃন্দ</h2>
          <p className="text-slate-500 dark:text-slate-400 font-bangla text-sm uppercase tracking-widest">বিদ্যালয়ের প্রাণশক্তি</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="relative group overflow-hidden rounded-[2.5rem] shadow-xl">
             <img 
               src="https://images.unsplash.com/photo-1544717297-fa154da09f5b?q=80&w=2070&auto=format&fit=crop" 
               alt="Principal" 
               className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent flex items-end p-8">
               <div className="text-white">
                 <p className="font-bold font-bangla text-xl">{settings?.principalName || 'মুহাম্মদ আবদুর রহমান'}</p>
                 <p className="text-sm font-bangla opacity-80 uppercase tracking-widest">প্রধান শিক্ষক, {settings?.schoolName || 'নবীপুর উচ্চ বিদ্যালয়'}</p>
               </div>
             </div>
           </div>

           <div className="space-y-6 px-4 md:px-0">
               <div className="inline-block p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-blue-50 dark:border-slate-700">
                 <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] font-bangla">প্রধান শিক্ষকের বাণী</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 font-bangla leading-relaxed text-lg italic">
                "{settings?.principalMessage || 'নবীপুর উচ্চ বিদ্যালয় ১৯৫৮ সাল থেকে এই জনপদে শিক্ষার আলো ছড়িয়ে আসছে। আমরা শুধু পুঁথিগত বিদ্যায় বিশ্বাস করি না, বরং একজন শিক্ষার্থীকে সুনাগরিক হিসেবে গড়ে তোলার জন্য যা যা প্রয়োজন তার সবকিছুই নিশ্চিত করার চেষ্টা করি।'}"
              </p>
              <div className="pt-4">
                 <Link to="/teachers" className="px-8 py-3 bg-blue-700 text-white rounded-full font-bold font-bangla hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2 w-fit">
                    শিক্ষক মন্ডলী সম্পর্কে জানুন <ArrowLeft size={18} className="rotate-180" />
                 </Link>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
