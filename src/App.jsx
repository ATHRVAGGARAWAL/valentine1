import React, { useState } from 'react';
import Desktop from './components/Desktop';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
    const [isUnlocked, setIsUnlocked] = useState(false);

    return (
        <div className="h-screen w-screen overflow-hidden romantic-gradient">
            <AnimatePresence>
                {!isUnlocked ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
                        className="h-full w-full flex flex-col items-center justify-center p-4"
                    >
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-6xl md:text-8xl font-playfair text-white mb-8 text-center"
                        >
                            Happy Valentine's Day,<br />
                            <span className="text-romantic-400">Palak</span>
                        </motion.h1>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsUnlocked(true)}
                            className="px-8 py-3 bg-romantic-600 hover:bg-romantic-500 text-white rounded-full font-medium tracking-wide shadow-lg shadow-romantic-900/50 transition-colors"
                        >
                            Enter Our World ❤️
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="h-full w-full"
                    >
                        <Desktop />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Atmosphere */}
            <div className="fixed inset-0 pointer-events-none z-0">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                            scale: Math.random() * 0.5 + 0.5,
                            opacity: Math.random() * 0.3
                        }}
                        animate={{
                            y: [0, -40, 0],
                            opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{
                            duration: 5 + Math.random() * 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute text-romantic-500/20 text-4xl"
                    >
                        ❤
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default App;
