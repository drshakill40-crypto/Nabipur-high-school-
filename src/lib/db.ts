import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  getDocs,
  where,
  limit
} from 'firebase/firestore';
import { db } from './firebase';
import { Notice, Teacher, ExamResult, GalleryPhoto, ClassRoutine, SchoolSettings } from '../types';

// Generic handle error (as required by instructions)
function handleFirestoreError(error: unknown, operation: string, path: string) {
  console.error(`Firestore Error [${operation}] on ${path}:`, error);
  throw error;
}

// Notifications / Notices
export const noticeService = {
  subscribe: (callback: (notices: Notice[]) => void) => {
    const q = query(collection(db, 'notices'), orderBy('date', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const notices = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Notice));
      callback(notices);
    }, (error) => handleFirestoreError(error, 'SUBSCRIBE', 'notices'));
  },
  add: async (notice: Omit<Notice, 'id'>) => {
    try {
      return await addDoc(collection(db, 'notices'), notice);
    } catch (error) {
      handleFirestoreError(error, 'ADD', 'notices');
    }
  },
  delete: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'notices', id));
    } catch (error) {
      handleFirestoreError(error, 'DELETE', `notices/${id}`);
    }
  }
};

// Teachers
export const teacherService = {
  subscribe: (callback: (teachers: Teacher[]) => void) => {
    const q = query(collection(db, 'teachers'), orderBy('name', 'asc'));
    return onSnapshot(q, (snapshot) => {
      const teachers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Teacher));
      callback(teachers);
    }, (error) => handleFirestoreError(error, 'SUBSCRIBE', 'teachers'));
  },
  add: async (teacher: Omit<Teacher, 'id'>) => {
    try {
      return await addDoc(collection(db, 'teachers'), teacher);
    } catch (error) {
      handleFirestoreError(error, 'ADD', 'teachers');
    }
  },
  delete: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'teachers', id));
    } catch (error) {
      handleFirestoreError(error, 'DELETE', `teachers/${id}`);
    }
  }
};

// Results
export const resultService = {
  searchByRoll: async (roll: string) => {
    try {
      const q = query(collection(db, 'results'), where('studentRoll', '==', roll));
      const snapshot = await getDocs(q);
      if (snapshot.empty) return null;
      return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as ExamResult;
    } catch (error) {
      handleFirestoreError(error, 'GET', 'results');
      return null;
    }
  },
  add: async (result: Omit<ExamResult, 'id'>) => {
    try {
      return await addDoc(collection(db, 'results'), result);
    } catch (error) {
      handleFirestoreError(error, 'ADD', 'results');
    }
  }
};

// Gallery
export const galleryService = {
  subscribe: (callback: (photos: GalleryPhoto[]) => void) => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const photos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryPhoto));
      callback(photos);
    }, (error) => handleFirestoreError(error, 'SUBSCRIBE', 'gallery'));
  },
  add: async (photo: Omit<GalleryPhoto, 'id'>) => {
    try {
      return await addDoc(collection(db, 'gallery'), photo);
    } catch (error) {
      handleFirestoreError(error, 'ADD', 'gallery');
    }
  },
  delete: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'gallery', id));
    } catch (error) {
      handleFirestoreError(error, 'DELETE', `gallery/${id}`);
    }
  }
};

// Students
export const studentService = {
  subscribe: (callback: (students: any[]) => void) => {
    const q = query(collection(db, 'students'), orderBy('roll', 'asc'));
    return onSnapshot(q, (snapshot) => {
      callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => handleFirestoreError(error, 'SUBSCRIBE', 'students'));
  },
  add: async (student: any) => {
    try {
      return await addDoc(collection(db, 'students'), student);
    } catch (error) {
      handleFirestoreError(error, 'ADD', 'students');
    }
  },
  delete: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'students', id));
    } catch (error) {
      handleFirestoreError(error, 'DELETE', `students/${id}`);
    }
  }
};

// Routines
export const routineService = {
  subscribe: (callback: (routines: ClassRoutine[]) => void) => {
    const q = query(collection(db, 'routines'));
    return onSnapshot(q, (snapshot) => {
      callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClassRoutine)));
    }, (error) => handleFirestoreError(error, 'SUBSCRIBE', 'routines'));
  },
  add: async (routine: Omit<ClassRoutine, 'id'>) => {
    try {
      return await addDoc(collection(db, 'routines'), routine);
    } catch (error) {
      handleFirestoreError(error, 'ADD', 'routines');
    }
  },
  delete: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'routines', id));
    } catch (error) {
      handleFirestoreError(error, 'DELETE', `routines/${id}`);
    }
  }
};

// Settings
export const settingsService = {
  get: async () => {
    try {
      const q = query(collection(db, 'settings'), limit(1));
      const snapshot = await getDocs(q);
      if (snapshot.empty) return null;
      return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as SchoolSettings;
    } catch (error) {
      handleFirestoreError(error, 'GET', 'settings');
      return null;
    }
  },
  subscribe: (callback: (settings: SchoolSettings | null) => void) => {
    const q = query(collection(db, 'settings'), limit(1));
    return onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        callback(null);
      } else {
        callback({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as SchoolSettings);
      }
    }, (error) => handleFirestoreError(error, 'SUBSCRIBE', 'settings'));
  },
  update: async (id: string, settings: Partial<SchoolSettings>) => {
    try {
      if (id === 'initial') {
        const docRef = await addDoc(collection(db, 'settings'), settings);
        return docRef.id;
      }
      const docRef = doc(db, 'settings', id);
      await updateDoc(docRef, settings);
    } catch (error) {
      handleFirestoreError(error, 'UPDATE', `settings/${id}`);
    }
  }
};
