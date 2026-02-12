import React from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Square } from 'lucide-react';
import Timeline from './Timeline';
import MemoryCard from './MemoryCard';
import ValentineFinale from './ValentineFinale';

const MemoryWindow = ({ id, onClose, type }) => {
    return (
        <motion.div
            drag
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`absolute top-20 left-40 glass rounded-xl shadow-2xl overflow-hidden flex flex-col z-10 ${type === 'finale' ? 'w-[700px] h-[550px]' : 'w-[600px] h-[450px]'
                }`}
        >
            {/* Header */}
            <div className="h-10 bg-white/5 border-b border-white/10 flex items-center justify-between px-4 cursor-grab active:cursor-grabbing">
                <span className="text-white/60 text-sm font-medium flex items-center gap-2">
                    {type === 'timeline' && 'Our Story Timeline'}
                    {type === 'videos' && 'Our Moments'}
                    {type === 'safari' && 'Safari Adventures'}
                    {type === 'secrets' && 'Special Memories'}
                    {type === 'finale' && 'A Special Question ❤️'}
                </span>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    <button
                        onClick={onClose}
                        className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center transition-colors"
                    >
                        <X className="w-2 h-2 text-white opacity-0 hover:opacity-100" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 bg-black/20">
                {type === 'timeline' && <Timeline />}
                {type === 'videos' && (
                    <div className="grid grid-cols-2 gap-6">
                        <MemoryCard title="The First Kiss" date="20 Apr" emoji="💋" />
                        <MemoryCard title="Love Ultra Pro Max" date="21 Dec" emoji="♾️" />
                    </div>
                )}
                {type === 'safari' && (
                    <div className="space-y-4">
                        <div className="glass p-4 rounded-lg">
                            <h3 className="text-romantic-300 font-medium">3 Jul — Crazy Safari</h3>
                            <p className="text-white/70 text-sm mt-1">Adventure mode was fully unlocked that day. Remember the lions?</p>
                        </div>
                        <div className="glass p-4 rounded-lg">
                            <h3 className="text-romantic-300 font-medium">6 Sep — Jungle Safari</h3>
                            <p className="text-white/70 text-sm mt-1">Deep in the greens, creating more of us.</p>
                        </div>
                    </div>
                )}
                {type === 'secrets' && (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="text-6xl mb-4">💧🐳</div>
                        <p className="text-romantic-200 italic font-playfair text-xl">"Only we know what this means..."</p>
                    </div>
                )}
                {type === 'finale' && <ValentineFinale />}
            </div>
        </motion.div>
    );
};

export default MemoryWindow;

