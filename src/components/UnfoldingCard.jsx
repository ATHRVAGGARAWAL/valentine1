import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const UnfoldingCard = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Placeholder video URL - User can replace this with their own or a local file
    const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-heart-shaped-balloons-floating-in-the-sky-4293-large.mp4";

    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 perspective-1000 z-10">
            <motion.div
                className="relative w-80 h-56 cursor-pointer preserve-3d"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={!isOpen ? { scale: 1.05 } : {}}
            >
                {/* Envelope Body */}
                <div className={`absolute inset-0 glass rounded-lg shadow-2xl transition-all duration-700 ${isOpen ? 'translate-y-32' : ''}`}>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                    className="text-romantic-800 font-playfair italic mt-12"
                                >
                                    <p className="text-xl mb-1">My Dearest Palak,</p>
                                    <p className="text-sm">Press play on our memories. ❤️</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Top Flap */}
                <motion.div
                    className="absolute top-0 left-0 w-full h-1/2 glass rounded-t-lg origin-top z-20"
                    initial={false}
                    animate={{ rotateX: isOpen ? -160 : 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <div className="absolute inset-x-0 bottom-0 h-px bg-white/20" />
                    {!isOpen && (
                        <div className="absolute inset-0 flex items-center justify-center pt-8">
                            <Heart className="w-10 h-10 text-romantic-500 fill-romantic-500 animate-pulse" />
                        </div>
                    )}
                </motion.div>

                {/* Paper / Letter (Slides up with Video) */}
                <motion.div
                    className="absolute inset-x-2 inset-y-0 bg-white/95 rounded-lg shadow-inner overflow-hidden -z-10"
                    initial={false}
                    animate={{
                        y: isOpen ? -80 : 0,
                        scale: isOpen ? 1 : 0.9,
                        opacity: isOpen ? 1 : 0,
                        height: isOpen ? '260px' : '100%'
                    }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    <div className="w-full h-full flex flex-col items-center p-3">
                        <div className="w-full h-40 bg-black rounded-md overflow-hidden relative shadow-md">
                            {isOpen && (
                                <video
                                    className="w-full h-full object-cover"
                                    src={videoUrl}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                />
                            )}
                            <div className="absolute top-2 right-2">
                                <Heart className="w-5 h-5 text-white/50 fill-white/20" />
                            </div>
                        </div>
                        <div className="mt-4 flex flex-col items-center">
                            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-romantic-400">Palak & You</span>
                            <div className="w-8 h-0.5 bg-romantic-100 mt-1 rounded-full" />
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default UnfoldingCard;
