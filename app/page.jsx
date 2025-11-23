'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

import loading from './assets/loading.gif'

export default function SplashScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const page = useRouter();

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
      page.push('/utama');
    }, 2200);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="fixed inset-0 bg-white flex items-center justify-center z-[9999]"
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <Image
              src={loading}
              alt="App Logo"
              width={110}
              height={110}
              className="rounded-xl"
            />

            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '90%' }}
              transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
              className="h-[3px] bg-black/80 mt-6 rounded-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
