import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Maximize2 } from 'lucide-react';

const MemoryCard = ({ title, date, emoji, videoSrc }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            layout
            onClick={() => setIsOpen(!isOpen)}
            className={`glass rounded-xl cursor-pointer overflow-hidden transition-all duration-500 ${isOpen ? 'col-span-2 row-span-2' : ''
                }`}
        >
            <div className="p-4 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <span className="text-romantic-400 text-[10px] font-bold uppercase tracking-wider">{date}</span>
                        <h3 className="text-white font-medium text-sm">{title}</h3>
                    </div>
                    <span className="text-2xl">{emoji}</span>
                </div>

                <div className="relative flex-1 min-h-[120px] bg-black/40 rounded-lg flex items-center justify-center group overflow-hidden">
                    {/* Placeholder for Video */}
                    <div className="absolute inset-0 bg-romantic-900/10 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white/20 group-hover:text-romantic-400 group-hover:scale-110 transition-all duration-300" />
                    </div>

                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 bg-black flex items-center justify-center"
                        >
                            <p className="text-white/40 text-xs italic">Video memory goes here ❤️</p>
                        </motion.div>
                    )}

                    <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4 text-white/40" />
                    </div>
                </div>

                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-4 pt-4 border-t border-white/10"
                    >
                        <p className="text-white/60 text-xs italic">
                            "Click to play this beautiful memory we shared. I'll never forget this moment..."
                        </p>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default MemoryCard;
