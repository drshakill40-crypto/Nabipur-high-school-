import { motion } from 'motion/react';
import { Bell, Calendar, Search, AlertCircle, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { formatDate } from '../lib/utils';
import { Notice } from '../types';
import { noticeService } from '../lib/db';

export default function NoticeBoard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<Notice['category'] | 'All'>('All');
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = noticeService.subscribe((data) => {
      setNotices(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredNotices = notices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || notice.category === filter;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <p className="font-bangla text-gray-500">নোটিশ লোড হচ্ছে...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900 font-bangla">নোটিশ বোর্ড</h1>
          <p className="text-gray-500 font-bangla">বিদ্যালয়ের সকল সাম্প্রতিক খবর ও আপডেট</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="নোটিশ খুঁজুন..."
              className="pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-64 font-bangla"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bangla"
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
          >
            <option value="All">সকল ক্যাটাগরি</option>
            <option value="General">সাধারণ</option>
            <option value="Exam">পরীক্ষা</option>
            <option value="Holiday">ছুটি</option>
            <option value="Event">অনুষ্ঠান</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice, idx) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white border p-6 rounded-2xl shadow-sm hover:shadow-md transition-all relative overflow-hidden group ${
                notice.isImportant ? 'border-red-100' : 'border-gray-100'
              }`}
            >
              {notice.isImportant && (
                <div className="absolute top-0 right-0">
                  <div className="bg-red-500 text-white text-[10px] px-8 py-1 rotate-45 translate-x-10 translate-y-3 font-bold uppercase tracking-wider">
                    জরুরি
                  </div>
                </div>
              )}
              
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl hidden sm:block ${
                  notice.category === 'Exam' ? 'bg-orange-50 text-orange-600' :
                  notice.category === 'Holiday' ? 'bg-green-50 text-green-600' :
                  notice.category === 'Event' ? 'bg-purple-50 text-purple-600' :
                  'bg-blue-50 text-blue-600'
                }`}>
                  <Bell size={24} />
                </div>
                
                <div className="space-y-4 flex-grow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-1 rounded-md font-bangla font-semibold ${
                        notice.category === 'Exam' ? 'bg-orange-100 text-orange-700' :
                        notice.category === 'Holiday' ? 'bg-green-100 text-green-700' :
                        notice.category === 'Event' ? 'bg-purple-100 text-purple-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {notice.category}
                      </span>
                      <div className="flex items-center gap-1 text-gray-400 text-sm font-bangla">
                        <Calendar size={14} />
                        {formatDate(notice.date)}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 font-bangla group-hover:text-blue-700 transition-colors">
                    {notice.title}
                  </h3>
                  
                  <p className="text-gray-600 font-bangla leading-relaxed whitespace-pre-wrap">
                    {notice.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300 space-y-4">
            <div className="inline-block p-4 bg-gray-50 text-gray-400 rounded-full">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-500 font-bangla">কোন নোটিশ পাওয়া যায়নি!</h3>
            <p className="text-gray-400 font-bangla">দয়া করে সার্চ বা ফিল্টার পরিবর্তন করে দেখুন।</p>
          </div>
        )}
      </div>
    </div>
  );
}
