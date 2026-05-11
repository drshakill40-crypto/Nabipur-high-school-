import { useState, useEffect } from 'react';
import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Mail, Lock, LayoutDashboard, Bell, Users, BookOpen, Image as ImageIcon, LogOut, Plus, Pencil, Trash2, Save, X, Loader2, Calendar, Settings, LogIn } from 'lucide-react';
import { cn } from '../lib/utils';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, User as FirebaseUser, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { noticeService, teacherService, galleryService, resultService, studentService, routineService, settingsService } from '../lib/db';
import { Notice, Teacher, Student, ClassRoutine, SchoolSettings } from '../types';

export default function Admin() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [activeTab, setActiveTab] = useState<'notices' | 'teachers' | 'results' | 'gallery' | 'students' | 'routines' | 'settings'>('notices');
  const [email, setEmail] = useState('wifihudon@gmail.com');
  const [password, setPassword] = useState('7467');
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.code === 'auth/user-not-found') {
        alert('এই ইমেইল দিয়ে কোনো অ্যাডমিন অ্যাকাউন্ট তৈরি করা হয়নি। দয়া করে Google Login ব্যবহার করুন।');
      } else if (error.code === 'auth/wrong-password') {
        alert('ভুল পাসওয়ার্ড। আবার চেষ্টা করুন।');
      } else if (error.code === 'auth/operation-not-allowed') {
        alert('ইমেইল লগইন বন্ধ আছে। দয়া করে Google Login ব্যবহার করুন অথবা Firebase এ Enable করুন।');
      } else {
        alert('লগইন করতে সমস্যা হচ্ছে। ত্রুটি: ' + error.message);
      }
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      console.error('Google login error:', error);
      if (error.code === 'auth/operation-not-allowed') {
        alert('Google লগইন মেথডটি Firebase Console এ চালু করা নেই। অনুগ্রহ করে Authentication > Sign-in method এ গিয়ে এটি Enable করুন।');
      } else {
        alert('Google লগইন ব্যর্থ হয়েছে: ' + error.message);
      }
    }
  };

  const handleLogout = () => signOut(auth);

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-blue-600" /></div>;
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-slate-700 max-w-md w-full space-y-8"
        >
          <div className="text-center space-y-2">
            <div className="inline-block p-4 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full mb-2">
              <ShieldCheck size={40} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-bangla">অ্যাডমিন প্রবেশ</h1>
            <p className="text-gray-500 dark:text-gray-400 font-bangla text-sm">আপনার ইমেইল ও পাসওয়ার্ড দিন</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 font-bangla">ইমেইল</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-sans dark:text-white" 
                placeholder="admin@nabipur.edu"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300 font-bangla">পাসওয়ার্ড</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-sans dark:text-white" 
                placeholder="••••••••"
                required
              />
            </div>
            <button 
              type="submit" 
              className="w-full py-4 bg-blue-700 text-white font-bold rounded-2xl hover:bg-blue-800 transition-all font-bangla text-lg shadow-lg shadow-blue-200 dark:shadow-none"
            >
              প্রবেশ করুন
            </button>
          </form>

          <div className="relative">
             <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100 dark:border-slate-700"></div></div>
             <div className="relative flex justify-center text-xs uppercase"><span className="bg-white dark:bg-slate-800 px-2 text-gray-400">অথবা</span></div>
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full py-4 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-700 dark:text-white rounded-2xl font-bold font-bangla transition-all flex items-center justify-center gap-3"
          >
            <img src="https://www.gstatic.com/firebase/anonymous-logos/google.png" className="w-5 h-5" alt="Google" />
            Google দিয়ে লগইন করুন
          </button>
          
          <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl border border-amber-100 dark:border-amber-900/30">
            <p className="text-[10px] text-amber-800 dark:text-amber-300 font-bangla leading-relaxed">
              <strong>টিপস:</strong> যদি লগইন করতে সমস্যা হয় (Operation not allowed), তবে আপনার <a href={`https://console.firebase.google.com/project/${auth.app.options.projectId}/authentication/providers`} target="_blank" rel="noopener noreferrer" className="underline font-bold">Firebase Console</a> এ গিয়ে Authentication {'>'} Sign-in method ট্যাব থেকে Email বা Google অপশনটি Enable করে দিন।
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-700 text-white rounded-2xl shadow-lg">
            <LayoutDashboard size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-bangla">ড্যাশবোর্ড</h1>
            <p className="text-gray-500 font-bangla text-sm">স্বাগতম, {user.email}</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="px-6 py-2 border border-gray-200 text-red-500 hover:bg-red-50 rounded-xl font-bold font-bangla flex items-center gap-2 transition-all"
        >
          <LogOut size={18} />
          লগ আউট
        </button>
      </div>

      <div className="flex overflow-x-auto gap-2 p-1 bg-white border border-gray-200 rounded-2xl md:max-w-max no-scrollbar">
        {[
          { id: 'notices', label: 'নোটিশ', icon: Bell },
          { id: 'teachers', label: 'শিক্ষক', icon: Users },
          { id: 'students', label: 'শিক্ষার্থী', icon: Users },
          { id: 'routines', label: 'রুটিন', icon: Calendar },
          { id: 'results', label: 'ফলাফল', icon: BookOpen },
          { id: 'gallery', label: 'ছবিঘর', icon: ImageIcon },
          { id: 'settings', label: 'সেটিংস', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl font-bold font-bangla transition-all whitespace-nowrap",
                activeTab === tab.id 
                  ? "bg-blue-700 text-white shadow-md" 
                  : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 min-h-[400px]">
         {activeTab === 'notices' && <NoticeManager />}
         {activeTab === 'teachers' && <TeacherManager />}
         {activeTab === 'students' && <StudentManager />}
         {activeTab === 'routines' && <RoutineManager />}
         {activeTab === 'results' && <ResultManager />}
         {activeTab === 'gallery' && <GalleryManager />}
         {activeTab === 'settings' && <SettingsManager />}
      </div>
    </div>
  );
}

function ResultManager() {
  const [roll, setRoll] = useState('');
  const [name, setName] = useState('');
  const [className, setClassName] = useState('দশম');
  const [grade, setGrade] = useState('A+');
  const [total, setTotal] = useState(0);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roll || !name) return;
    await resultService.add({
      studentRoll: roll,
      studentName: name,
      class: className,
      examName: 'বার্ষিক পরীক্ষা ২০২৬',
      totalMarks: Number(total),
      grade: grade,
      publishedAt: new Date().toISOString(),
      subjects: [
        { name: 'গড় ফলাফল', marks: Number(total), grade: grade }
      ]
    });
    setRoll('');
    setName('');
    alert('ফলাফল সফলভাবে যোগ হয়েছে!');
  };

  return (
    <div className="space-y-6">
       <h2 className="text-xl font-bold font-bangla">ফলাফল এন্ট্রি</h2>
       <form onSubmit={handleAdd} className="p-6 bg-slate-50 rounded-2xl space-y-4 border border-blue-100 grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="রোল নম্বর (উদা: ১০১)" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={roll} onChange={e => setRoll(e.target.value)} required />
          <input placeholder="শিক্ষার্থীর নাম" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={name} onChange={e => setName(e.target.value)} required />
          <select className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={className} onChange={e => setClassName(e.target.value)}>
            <option value="ষষ্ঠ">ষষ্ঠ</option>
            <option value="সপ্তম">সপ্তম</option>
            <option value="অষ্টম">অষ্টম</option>
            <option value="নবম">নবম</option>
            <option value="দশম">দশম</option>
          </select>
          <input type="number" placeholder="মোট নম্বর" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={total} onChange={e => setTotal(Number(e.target.value))} />
          <input placeholder="গ্রেড (উদা: A+)" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={grade} onChange={e => setGrade(e.target.value)} />
          <button type="submit" className="md:col-span-2 py-3 bg-blue-700 text-white rounded-xl font-bold font-bangla">ফলাফল পাবলিশ করুন</button>
       </form>
    </div>
  );
}

function RoutineManager() {
  const [routines, setRoutines] = useState<ClassRoutine[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newRoutine, setNewRoutine] = useState<Partial<ClassRoutine>>({ class: 'দশম', section: 'ক' });

  useEffect(() => {
    return routineService.subscribe(setRoutines);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoutine.class || !newRoutine.fileUrl) return;
    await routineService.add(newRoutine as Omit<ClassRoutine, 'id'>);
    setIsAdding(false);
    setNewRoutine({ class: 'দশম', section: 'ক' });
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
         <h2 className="text-xl font-bold font-bangla">রুটিন ব্যবস্থাপনা</h2>
         <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-bold font-bangla text-sm hover:bg-green-700 transition-all">
           <Plus size={18} /> নতুন রুটিন
         </button>
       </div>

       {isAdding && (
         <form onSubmit={handleAdd} className="p-6 bg-slate-50 rounded-2xl space-y-4 border border-blue-100 grid grid-cols-1 md:grid-cols-3 gap-4">
            <select className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={newRoutine.class} onChange={e => setNewRoutine({...newRoutine, class: e.target.value})}>
               <option value="ষষ্ঠ">ষষ্ঠ</option>
               <option value="সপ্তম">সপ্তম</option>
               <option value="অষ্টম">অষ্টম</option>
               <option value="নবম">নবম</option>
               <option value="দশম">দশম</option>
            </select>
            <input placeholder="শাখা (উদা: ক)" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={newRoutine.section || ''} onChange={e => setNewRoutine({...newRoutine, section: e.target.value})} />
            <input placeholder="পিডিএফ লিংক (PDF URL)" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={newRoutine.fileUrl || ''} onChange={e => setNewRoutine({...newRoutine, fileUrl: e.target.value})} />
            <button type="submit" className="md:col-span-3 py-3 bg-blue-700 text-white rounded-xl font-bold font-bangla shadow-lg">রুটিন যোগ করুন</button>
         </form>
       )}

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
         {routines.map(r => (
            <div key={r.id} className="p-4 border border-gray-100 rounded-2xl flex items-center justify-between">
               <div>
                  <h4 className="font-bold text-gray-900 font-bangla font-bangla">{r.class} শ্রেণী - {r.section} শাখা</h4>
                  <a href={r.fileUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">রুটিন ফাইল দেখুন</a>
               </div>
               <button onClick={() => routineService.delete(r.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                  <Trash2 size={16} />
               </button>
            </div>
         ))}
       </div>
    </div>
  );
}

function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newStudent, setNewStudent] = useState<Partial<Student>>({ class: 'দশম' });

  useEffect(() => {
    return studentService.subscribe(setStudents);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.roll) return;
    await studentService.add(newStudent as Omit<Student, 'id'>);
    setIsAdding(false);
    setNewStudent({ class: 'দশম' });
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
         <h2 className="text-xl font-bold font-bangla">শিক্ষার্থী ব্যবস্থাপনা</h2>
         <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-bold font-bangla text-sm hover:bg-green-700 transition-all">
           <Plus size={18} /> নতুন শিক্ষার্থী
         </button>
       </div>

       {isAdding && (
         <form onSubmit={handleAdd} className="p-6 bg-slate-50 rounded-2xl space-y-4 border border-blue-100 grid grid-cols-1 md:grid-cols-3 gap-4">
            <input placeholder="নাম" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={newStudent.name || ''} onChange={e => setNewStudent({...newStudent, name: e.target.value})} />
            <input placeholder="রোল" className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={newStudent.roll || ''} onChange={e => setNewStudent({...newStudent, roll: e.target.value})} />
            <select className="px-4 py-2 rounded-xl border border-gray-200 font-bangla" value={newStudent.class} onChange={e => setNewStudent({...newStudent, class: e.target.value})}>
               <option value="ষষ্ঠ">ষষ্ঠ</option>
               <option value="সপ্তম">সপ্তম</option>
               <option value="অষ্টম">অষ্টম</option>
               <option value="নবম">নবম</option>
               <option value="দশম">দশম</option>
            </select>
            <button type="submit" className="md:col-span-3 py-3 bg-blue-700 text-white rounded-xl font-bold font-bangla shadow-lg">যোগ করুন</button>
         </form>
       )}

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         {students.map(student => (
            <div key={student.id} className="p-4 border border-gray-100 rounded-2xl flex items-center justify-between">
               <div>
                  <h4 className="font-bold text-gray-900 font-bangla">{student.name}</h4>
                  <p className="text-xs text-gray-500 font-bangla">রোল: {student.roll} | ক্লাস: {student.class}</p>
               </div>
               <button onClick={() => studentService.delete(student.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                  <Trash2 size={16} />
               </button>
            </div>
         ))}
       </div>
    </div>
  );
}

function NoticeManager() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newNotice, setNewNotice] = useState<Partial<Notice>>({ category: 'General', isImportant: false });

  useEffect(() => {
    return noticeService.subscribe(setNotices);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content) return;
    await noticeService.add({
      ...newNotice as Omit<Notice, 'id'>,
      date: new Date().toISOString()
    });
    setIsAdding(false);
    setNewNotice({ category: 'General', isImportant: false });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-bangla">নোটিশ ব্যবস্থাপনা</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-bold font-bangla text-sm hover:bg-green-700 transition-all font-bangla"
        >
          <Plus size={18} />
          নতুন নোটিশ
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="p-6 bg-slate-50 rounded-2xl space-y-4 border border-blue-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-bold font-bangla">শিরোনাম</label>
              <input 
                type="text" 
                value={newNotice.title || ''}
                onChange={(e) => setNewNotice({...newNotice, title: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 font-bangla"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-bold font-bangla">ক্যাটাগরি</label>
              <select 
                value={newNotice.category}
                onChange={(e) => setNewNotice({...newNotice, category: e.target.value as any})}
                className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 font-bangla"
              >
                <option value="General">সাধারণ</option>
                <option value="Exam">পরীক্ষা</option>
                <option value="Holiday">ছুটি</option>
                <option value="Event">অনুষ্ঠান</option>
              </select>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold font-bangla">বিস্তারিত বর্ননা</label>
            <textarea 
              rows={4}
              value={newNotice.content || ''}
              onChange={(e) => setNewNotice({...newNotice, content: e.target.value})}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 font-bangla"
              required
            ></textarea>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="important" 
              checked={newNotice.isImportant}
              onChange={(e) => setNewNotice({...newNotice, isImportant: e.target.checked})}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label htmlFor="important" className="text-sm font-bangla text-gray-700">জরুরি নোটিশ হিসেবে মার্ক করুন</label>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-6 py-2 bg-blue-700 text-white rounded-xl font-bold font-bangla flex items-center gap-2">
              <Save size={18} /> সংরক্ষন করুন
            </button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-2 bg-gray-200 text-gray-700 rounded-xl font-bold font-bangla">বাতিল</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 text-left">
              <th className="pb-4 font-bangla text-gray-400 font-medium">শিরোনাম</th>
              <th className="pb-4 font-bangla text-gray-400 font-medium">ক্যাটাগরি</th>
              <th className="pb-4 font-bangla text-gray-400 font-medium text-right">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {notices.map((notice) => (
              <tr key={notice.id} className="group">
                <td className="py-4 font-bold text-gray-900 font-bangla">{notice.title}</td>
                <td className="py-4 font-bangla">
                  <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-bold">{notice.category}</span>
                </td>
                <td className="py-4 text-right">
                  <button 
                    onClick={() => noticeService.delete(notice.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TeacherManager() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newTeacher, setNewTeacher] = useState<Partial<Teacher>>({});

  useEffect(() => {
    return teacherService.subscribe(setTeachers);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeacher.name || !newTeacher.subject) return;
    await teacherService.add(newTeacher as Omit<Teacher, 'id'>);
    setIsAdding(false);
    setNewTeacher({});
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-bangla">শিক্ষক ব্যবস্থাপনা</h2>
        <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-bold font-bangla text-sm hover:bg-green-700 transition-all">
          <Plus size={18} />
          নতুন শিক্ষক যুক্ত করুন
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="p-6 bg-slate-50 rounded-2xl space-y-4 border border-blue-100">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <input 
                placeholder="নাম"
                className="px-4 py-2 rounded-xl border border-gray-200 outline-none font-bangla"
                value={newTeacher.name || ''}
                onChange={(e) => setNewTeacher({...newTeacher, name: e.target.value})}
              />
              <input 
                placeholder="বিষয়"
                className="px-4 py-2 rounded-xl border border-gray-200 outline-none font-bangla"
                value={newTeacher.subject || ''}
                onChange={(e) => setNewTeacher({...newTeacher, subject: e.target.value})}
              />
              <input 
                placeholder="উপাধি (উদা: প্রধান শিক্ষক)"
                className="px-4 py-2 rounded-xl border border-gray-200 outline-none font-bangla"
                value={newTeacher.designation || ''}
                onChange={(e) => setNewTeacher({...newTeacher, designation: e.target.value})}
              />
              <input 
                placeholder="ফোন নম্বর"
                className="px-4 py-2 rounded-xl border border-gray-200 outline-none font-bangla"
                value={newTeacher.phone || ''}
                onChange={(e) => setNewTeacher({...newTeacher, phone: e.target.value})}
              />
              <input 
                placeholder="ছবির লিংক (URL)"
                className="px-4 py-2 rounded-xl border border-gray-200 outline-none font-bangla"
                value={newTeacher.image || ''}
                onChange={(e) => setNewTeacher({...newTeacher, image: e.target.value})}
              />
           </div>
           <div className="flex gap-2">
            <button type="submit" className="px-6 py-2 bg-blue-700 text-white rounded-xl font-bold font-bangla">সংরক্ষণ</button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-2 bg-gray-200 text-gray-700 rounded-xl font-bold font-bangla">বাতিল</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teachers.map((teacher) => (
          <div key={teacher.id} className="p-4 border border-gray-100 rounded-2xl flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden shrink-0">
                <img src={teacher.image || `https://i.pravatar.cc/150?u=${teacher.id}`} alt={teacher.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-gray-900 font-bangla truncate">{teacher.name}</h4>
                <p className="text-xs text-gray-500 font-bangla">{teacher.designation} | {teacher.subject}</p>
              </div>
            </div>
            <button onClick={() => teacherService.delete(teacher.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg shrink-0">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function GalleryManager() {
  const [photos, setPhotos] = useState<Notice[]>([]); // Using Notice type temporarily for simple state
  const [isAdding, setIsAdding] = useState(false);
  const [newPhoto, setNewPhoto] = useState<Partial<Notice>>({});

  useEffect(() => {
    return galleryService.subscribe(setPhotos as any);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhoto.title || !newPhoto.content) return; // title=caption, content=url
    await galleryService.add({
      caption: newPhoto.title,
      url: newPhoto.content,
      createdAt: new Date().toISOString()
    } as any);
    setIsAdding(false);
    setNewPhoto({});
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-bangla">ছবিঘর ব্যবস্থাপনা</h2>
        <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-bold font-bangla text-sm hover:bg-green-700 transition-all">
          <Plus size={18} />
          নতুন ছবি যুক্ত করুন
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="p-6 bg-slate-50 rounded-2xl space-y-4 border border-blue-100">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                placeholder="ক্যাপশন (উদা: বার্ষিক পিকনিক)"
                className="px-4 py-2 rounded-xl border border-gray-200 outline-none font-bangla"
                value={newPhoto.title || ''}
                onChange={(e) => setNewPhoto({...newPhoto, title: e.target.value})}
              />
              <input 
                placeholder="ছবির লিংক (Image Direct URL)"
                className="px-4 py-2 rounded-xl border border-gray-200 outline-none font-bangla"
                value={newPhoto.content || ''}
                onChange={(e) => setNewPhoto({...newPhoto, content: e.target.value})}
              />
           </div>
           <div className="flex gap-2">
            <button type="submit" className="px-6 py-2 bg-blue-700 text-white rounded-xl font-bold font-bangla">আপলোড</button>
            <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-2 bg-gray-200 text-gray-700 rounded-xl font-bold font-bangla">বাতিল</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {photos.map((photo: any) => (
          <div key={photo.id} className="relative group rounded-xl overflow-hidden aspect-video border border-gray-100 shadow-sm">
            <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={() => galleryService.delete(photo.id)}
                className="p-2 bg-white text-red-500 rounded-full hover:scale-110 transition-transform"
              >
                <Trash2 size={20} />
              </button>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-black/60 p-2">
              <p className="text-[10px] text-white font-bangla truncate">{photo.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsManager() {
  const [settings, setSettings] = useState<SchoolSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<SchoolSettings>>({});

  useEffect(() => {
    return settingsService.subscribe((data) => {
      setSettings(data);
      if (data) setFormData(data);
      setLoading(false);
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const id = settings?.id || 'initial';
    await settingsService.update(id, formData);
    alert('সেটিংস সফলভাবে আপডেট হয়েছে!');
    setLoading(false);
  };

  if (loading && !settings) return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-blue-600" /></div>;

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-2xl font-bold font-bangla text-slate-800">স্কুল সেটিংস</h2>
          <p className="text-xs text-gray-400 font-bangla">এখানে বিদ্যালয়ের সাধারণ তথ্যাবলী পরিবর্তন করা যায়</p>
       </div>

       <form onSubmit={handleSave} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 font-bangla">বিদ্যালয়ের নাম</label>
                <input 
                  type="text" 
                  value={formData.schoolName || ''}
                  onChange={e => setFormData({...formData, schoolName: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bangla text-slate-800"
                />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 font-bangla">স্থাপিত (সাল/তারিখ)</label>
                <input 
                   type="text" 
                   value={formData.establishedIn || ''}
                   onChange={e => setFormData({...formData, establishedIn: e.target.value})}
                   className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bangla text-slate-800"
                />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 font-bangla">বর্তমান সেশন</label>
                <input 
                   type="text" 
                   value={formData.session || ''}
                   onChange={e => setFormData({...formData, session: e.target.value})}
                   className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bangla text-slate-800"
                />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 font-bangla">প্রধান শিক্ষকের নাম</label>
                <input 
                   type="text" 
                   value={formData.principalName || ''}
                   onChange={e => setFormData({...formData, principalName: e.target.value})}
                   className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bangla text-slate-800"
                />
             </div>
          </div>

          <div className="space-y-2">
             <label className="text-sm font-bold text-gray-700 font-bangla">প্রধান শিক্ষকের বাণী</label>
             <textarea 
                rows={4}
                value={formData.principalMessage || ''}
                onChange={e => setFormData({...formData, principalMessage: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bangla text-slate-800"
             />
          </div>

          <div className="bg-blue-50 p-6 rounded-[2rem] space-y-4">
             <h3 className="font-bold text-blue-900 font-bangla">যোগাযোগের তথ্য</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-xs font-bold text-blue-700 font-bangla">মোবাইল</label>
                   <input 
                      type="text" 
                      value={formData.mobile || ''}
                      onChange={e => setFormData({...formData, mobile: e.target.value})}
                      className="w-full px-4 py-2 bg-white border border-blue-100 rounded-xl font-bangla text-slate-800"
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-blue-700 font-bangla">ইমেইল</label>
                   <input 
                      type="email" 
                      value={formData.email || ''}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-2 bg-white border border-blue-100 rounded-xl font-sans text-slate-800"
                   />
                </div>
                <div className="md:col-span-2 space-y-1">
                   <label className="text-xs font-bold text-blue-700 font-bangla">ঠিকানা</label>
                   <input 
                      type="text" 
                      value={formData.address || ''}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                      className="w-full px-4 py-2 bg-white border border-blue-100 rounded-xl font-bangla text-slate-800"
                   />
                </div>
             </div>
          </div>

          <button 
             type="submit"
             disabled={loading}
             className="w-full py-4 bg-blue-700 text-white font-bold rounded-2xl hover:bg-blue-800 transition-all font-bangla text-lg shadow-xl flex items-center justify-center gap-2"
          >
             {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
             সেটিংস আপডেট করুন
          </button>
       </form>
    </div>
  );
}
