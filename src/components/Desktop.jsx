import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, Camera, MapPin, Star, Music, X } from 'lucide-react';
import MemoryWindow from './MemoryWindow';
import UnfoldingCard from './UnfoldingCard';

const memories = [
    { id: 'timeline', title: 'Our Story', icon: Calendar, color: 'text-pink-400' },
    { id: 'videos', title: 'Moments', icon: Camera, color: 'text-red-400' },
    { id: 'safari', title: 'Adventures', icon: MapPin, color: 'text-emerald-400' },
    { id: 'secrets', title: 'Us', icon: Star, color: 'text-yellow-400' },
    { id: 'finale', title: 'For You', icon: Heart, color: 'text-romantic-500' },
];


const Desktop = () => {
    const [activeWindows, setActiveWindows] = useState([]);

    const openWindow = (id) => {
        if (!activeWindows.includes(id)) {
            setActiveWindows([...activeWindows, id]);
        }
    };

    const closeWindow = (id) => {
        setActiveWindows(activeWindows.filter(w => w !== id));
    };

    return (
        <div className="relative h-full w-full p-8 select-none">
            {/* Icons Grid */}
            <div className="grid grid-cols-1 gap-8 w-24">
                {memories.map((memory) => {
                    const Icon = memory.icon;
                    return (
                        <motion.div
                            key={memory.id}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => openWindow(memory.id)}
                            className="flex flex-col items-center gap-2 cursor-pointer group"
                        >
                            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-white/10 transition-colors">
                                <Icon className={`w-8 h-8 ${memory.color}`} />
                            </div>
                            <span className="text-white text-xs font-medium tracking-wide shadow-sm">
                                {memory.title}
                            </span>
                        </motion.div>
                    );
                })}
            </div>

            {/* Centered Unfolding Card */}
            <UnfoldingCard />

            {/* Windows Layer */}

            <AnimatePresence>
                {activeWindows.map((id) => (
                    <MemoryWindow
                        key={id}
                        id={id}
                        onClose={() => closeWindow(id)}
                        type={id}
                    />
                ))}
            </AnimatePresence>

            {/* Footer / Taskbar */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 glass rounded-full z-50">
                <Heart className="w-6 h-6 text-romantic-500 fill-romantic-500" />
                <div className="w-px h-6 bg-white/20 mx-2" />
                <span className="text-white/80 text-sm font-medium">14 Feb 2026 — Thinking of You, Palak</span>
            </div>
        </div>
    );
};

export default Desktop;
