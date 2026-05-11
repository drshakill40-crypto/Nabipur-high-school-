import { motion } from 'motion/react';
import { Image as ImageIcon, Maximize2, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { GalleryPhoto } from '../types';
import { galleryService } from '../lib/db';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = galleryService.subscribe((data) => {
      setPhotos(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <p className="font-bangla text-gray-500">ছবিঘর লোড হচ্ছে...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 font-bangla">ছবিঘর</h1>
        <p className="text-gray-500 font-bangla">নবীপুর উচ্চ বিদ্যালয়ের বিশেষ মুহূর্তগুলোর সংগ্রহ</p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {photos.map((photo, idx) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="relative group cursor-pointer break-inside-avoid rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
            onClick={() => setSelectedImage(photo.url)}
          >
            <img 
              src={photo.url} 
              alt={photo.caption} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center text-white">
              <Maximize2 size={32} className="mb-4 text-blue-400" />
              <p className="font-bangla font-semibold text-lg">{photo.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox placeholder */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <img src={selectedImage} className="max-w-full max-h-full rounded-lg shadow-2xl" />
        </div>
      )}
    </div>
  );
}
