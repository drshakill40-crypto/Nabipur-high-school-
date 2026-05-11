import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, User, Download, AlertCircle, Loader2 } from 'lucide-react';
import { ExamResult } from '../types';
import { resultService } from '../lib/db';

export default function Results() {
  const [roll, setRoll] = useState('');
  const [result, setResult] = useState<ExamResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setHasSearched(true);
    const found = await resultService.searchByRoll(roll);
    setResult(found);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 font-bangla">পরীক্ষার ফলাফল</h1>
        <p className="text-gray-500 font-bangla">আপনার রোল নম্বর দিয়ে পরীক্ষার ফলাফল অনুসন্ধান করুন।</p>
      </div>

      {/* Search Bar */}
      <div className="bg-blue-700 p-8 md:p-12 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <form onSubmit={handleSearch} className="relative z-10 space-y-6">
          <div className="space-y-2">
            <label className="text-sm uppercase tracking-wider font-bold opacity-80 font-bangla">রোল নম্বর লিখুন</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                placeholder="উদা: ১০১"
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
                className="flex-grow px-6 py-4 rounded-2xl bg-white text-gray-900 focus:ring-4 focus:ring-blue-400 outline-none font-bangla text-lg"
                required
              />
              <button 
                type="submit"
                className="px-10 py-4 bg-white text-blue-700 font-bold rounded-2xl hover:bg-blue-50 transition-all font-bangla text-lg flex items-center justify-center gap-2"
              >
                <Search size={24} />
                সার্চ করুন
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Search Result */}
      <AnimatePresence mode="wait">
        {hasSearched && (
          result ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden"
            >
              <div className="bg-slate-50 p-8 border-b border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-blue-700">
                    <User size={24} />
                    <span className="text-sm font-bold uppercase tracking-widest font-bangla">শিক্ষার্থীর তথ্য</span>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 font-bangla">{result.studentName}</h2>
                    <p className="text-gray-500 font-bangla">রোল: {result.studentRoll} | শ্রেণী: {result.class}</p>
                  </div>
                </div>
                <div className="flex flex-col md:items-end justify-center space-y-2">
                  <span className="text-sm text-gray-500 font-bangla">{result.examName}</span>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-xs text-gray-400 uppercase font-bold font-bangla">গ্রেড</p>
                      <p className="text-3xl font-black text-blue-700">{result.grade}</p>
                    </div>
                    <div className="h-10 w-px bg-gray-200" />
                    <div className="text-center">
                      <p className="text-xs text-gray-400 uppercase font-bold font-bangla">মোট নম্বর</p>
                      <p className="text-3xl font-black text-gray-900">{result.totalMarks}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <table className="w-full">
                  <thead>
                    <tr className="text-left border-b border-gray-100">
                      <th className="pb-4 font-bangla text-gray-400 font-medium">বিষয়</th>
                      <th className="pb-4 font-bangla text-gray-400 font-medium text-center">নম্বর</th>
                      <th className="pb-4 font-bangla text-gray-400 font-medium text-right">গ্রেড</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.subjects.map((sub, idx) => (
                      <tr key={idx} className="border-b border-gray-50 last:border-0">
                        <td className="py-4 font-bold text-gray-700 font-bangla">{sub.name}</td>
                        <td className="py-4 text-center font-mono text-gray-600">{sub.marks}</td>
                        <td className="py-4 text-right font-bold text-blue-600">{sub.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button className="w-full mt-8 py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 font-bold font-bangla hover:border-blue-200 hover:text-blue-400 transition-all flex items-center justify-center gap-2">
                  <Download size={20} />
                  মার্কশীট ডাউনলোড করুন
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-300 space-y-4"
            >
              <div className="inline-block p-4 bg-red-50 text-red-400 rounded-full">
                <AlertCircle size={40} />
              </div>
              <h3 className="text-xl font-bold text-gray-600 font-bangla">ফলাফল পাওয়া যায়নি!</h3>
              <p className="text-gray-400 font-bangla">দয়া করে সঠিক রোল নম্বর দিয়ে পুনরায় চেষ্টা করুন।</p>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
}
