import { motion } from 'motion/react';
import { Calendar, Download, Bookmark, Clock, MapPin } from 'lucide-react';

const routines = [
  { class: 'ষষ্ঠ শ্রেণী', updated: '১০ মে, ২০২৬', image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=1932&auto=format&fit=crop' },
  { class: 'সপ্তম শ্রেণী', updated: '১০ মে, ২০২৬', image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=1932&auto=format&fit=crop' },
  { class: 'অষ্টম শ্রেণী', updated: '১২ মে, ২০২৬', image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=1932&auto=format&fit=crop' },
  { class: 'নবম শ্রেণী (বিজ্ঞান)', updated: '১২ মে, ২০২৬', image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=1932&auto=format&fit=crop' },
  { class: 'দশম শ্রেণী (বিজ্ঞান)', updated: '১২ মে, ২০২৬', image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=1932&auto=format&fit=crop' },
];

export default function Routine() {
  return (
    <div className="space-y-12 pb-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 font-bangla">শ্রেণীভিত্তিক রুটিন</h1>
        <p className="text-gray-500 font-bangla">আপনার ক্লাসের রুটিন এখান থেকে দেখে নিন বা ডাউনলোড করুন</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {routines.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm group hover:shadow-xl transition-all"
          >
            <div className="h-48 bg-blue-700 relative flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
               <Calendar size={64} className="text-white/20 absolute -right-4 -bottom-4 rotate-12" />
               <h3 className="text-3xl font-bold text-white font-bangla relative z-10">{item.class}</h3>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-500 text-sm font-bangla">
                  <Clock size={16} />
                  <span>সর্বশেষ আপডেট: {item.updated}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm font-bangla">
                  <MapPin size={16} />
                  <span>স্থান: সংশ্লিষ্ঠ শ্রেণীকক্ষ</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-700 font-bold rounded-xl font-bangla hover:bg-blue-100 transition-all text-sm">
                  <Bookmark size={16} />
                  দেখুন
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-blue-700 text-white font-bold rounded-xl font-bangla hover:bg-blue-800 transition-all text-sm shadow-sm">
                  <Download size={16} />
                  ডাউনলোড
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Note for students */}
      <div className="bg-yellow-50 border border-yellow-100 p-6 rounded-2xl flex gap-4 items-start">
        <div className="p-2 bg-yellow-100 text-yellow-700 rounded-lg">
          <Bookmark size={20} />
        </div>
        <div>
          <h4 className="font-bold text-yellow-800 font-bangla">সতর্কবার্তা:</h4>
          <p className="text-yellow-700 text-sm font-bangla leading-relaxed">
            বিশেষ কারণে ক্লাস রুটিন পরিবর্তন হতে পারে। নিয়মিত নোটিশ বোর্ড চেক করার জন্য পরামর্শ দেওয়া হচ্ছে। কোভিডের মতো জরুরি অবস্থায় অনলাইব ক্লাসের রুটিন আমাদের ফেসবুক পেজেও পাওয়া যাবে।
          </p>
        </div>
      </div>
    </div>
  );
}
