import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const ValentineFinale = () => {
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [showLove, setShowLove] = useState(false);

    const handleNoHover = () => {
        const newX = Math.random() * 200 - 100;
        const newY = Math.random() * 200 - 100;
        setNoButtonPos({ x: newX, y: newY });
    };

    const handleYes = () => {
        setShowLove(true);
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#e11d48', '#fb7185', '#ffffff']
        });
    };

    return (
        <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-romantic-950/20">
            <AnimatePresence mode="wait">
                {!showLove ? (
                    <motion.div
                        key="question"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        className="space-y-8"
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="flex justify-center"
                        >
                            <Heart className="w-20 h-20 text-romantic-500 fill-romantic-500 shadow-xl" />
                        </motion.div>

                        <h2 className="text-3xl md:text-5xl font-playfair text-white">
                            Will you be my Valentine,<br />
                            <span className="text-romantic-400">Palak?</span>
                        </h2>

                        <div className="flex items-center justify-center gap-6 relative h-20">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={handleYes}
                                className="px-10 py-3 bg-romantic-600 hover:bg-romantic-500 text-white rounded-full font-bold shadow-lg shadow-romantic-900/50 transition-colors z-20"
                            >
                                YES!
                            </motion.button>

                            <motion.button
                                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                                onMouseEnter={handleNoHover}
                                className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white/80 rounded-full font-medium transition-colors cursor-default"
                            >
                                No
                            </motion.button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <div className="text-7xl">💖</div>
                        <h2 className="text-4xl md:text-6xl font-playfair text-white">
                            I Knew You'd Say Yes!
                        </h2>
                        <p className="text-romantic-200 text-xl italic">
                            "You make my world a better place, Palak. I love you to the moon and back!"
                        </p>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5, type: 'spring' }}
                            className="text-romantic-500 font-bold text-2xl"
                        >
                            Forever & Always ♾️
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ValentineFinale;
