import React from 'react';
import { motion } from 'motion/react';

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col h-full animate-pulse">
      <div className="relative aspect-square p-8 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
        <div className="w-3/4 h-3/4 bg-gray-200 dark:bg-gray-700 rounded-2xl" />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded-md mb-3" />
          <div className="w-full h-5 bg-gray-200 dark:bg-gray-700 rounded-md mb-2" />
          <div className="w-2/3 h-5 bg-gray-200 dark:bg-gray-700 rounded-md" />
        </div>
        
        <div className="mt-8 flex items-center justify-between">
          <div className="w-24 h-8 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-2xl" />
        </div>
      </div>
    </div>
  );
};
