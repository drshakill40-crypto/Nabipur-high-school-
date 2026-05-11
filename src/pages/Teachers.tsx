import { motion } from 'motion/react';
import { Phone, Mail, BookOpen, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Teacher } from '../types';
import { teacherService } from '../lib/db';

export default function Teachers() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = teacherService.subscribe((data) => {
      setTeachers(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <p className="font-bangla text-gray-500">শিক্ষক তালিকা লোড হচ্ছে...</p>
      </div>
    );
  }
  return (
    <div className="space-y-12 pb-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 font-bangla">আমাদের শিক্ষক মন্ডলী</h1>
        <p className="text-gray-500 font-bangla max-w-2xl mx-auto">অভিজ্ঞ ও সুদক্ষ শিক্ষক মন্ডলী নবীপুর উচ্চ বিদ্যালয়ের শিক্ষার্থীদের মেধা ও মনন বিকাশে নিরলশভাবে কাজ করে যাচ্ছেন।</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:columns-3 xl:grid-cols-4 gap-8">
        {teachers.map((teacher, idx) => (
          <motion.div
            key={teacher.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={teacher.image} 
                alt={teacher.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-900/80 to-transparent p-4">
                <span className="text-blue-300 text-xs font-bangla font-semibold uppercase tracking-wider">{teacher.designation}</span>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-gray-900 font-bangla">{teacher.name}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm font-bangla">
                  <BookOpen size={16} />
                  <span>বিষয়: {teacher.subject}</span>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-gray-100">
                <a 
                  href={`tel:${teacher.phone}`}
                  className="flex items-center gap-3 text-gray-600 hover:text-blue-700 transition-colors font-bangla text-sm"
                >
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <Phone size={16} className="text-blue-600" />
                  </div>
                  {teacher.phone}
                </a>
                <div className="flex items-center gap-3 text-gray-600 font-bangla text-sm">
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <Mail size={16} className="text-blue-600" />
                  </div>
                  যোগাযোগ করুন
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
