import React from 'react';
import { motion } from 'framer-motion';

const events = [
    { date: '2 Feb', title: 'I said "I like you."', desc: 'The beginning of everything.' },
    { date: '8 Feb', title: 'I said "I love you."', desc: 'Fast? Yes. Real? Very.' },
    { date: '28 Feb', title: 'First time at your house', desc: 'Felt like I already belonged there.' },
    { date: '12 Mar', title: 'First date → Couple 💑', desc: 'Officially us.' },
    { date: '20 Apr', title: 'First kiss 💋', desc: 'Time paused.' },
    { date: '3 Jul', title: 'Crazy safari 🐾', desc: 'Adventure mode unlocked.' },
    { date: '9 Jul', title: 'A promise 🤞', desc: 'Not just words.' },
    { date: '6 Sep', title: 'Jungle safari 🌿', desc: 'More memories, more us.' },
    { date: '25 Oct', title: '💧🐳', desc: '(Only we know what this means)' },
    { date: '21 Dec 2025', title: 'Love Ultra Pro Max ♾️', desc: 'Beyond labels now.' },
];

const Timeline = () => {
    return (
        <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-white/20" />
            <div className="space-y-12 pl-12 relative">
                {events.map((event, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative"
                    >
                        <div className="absolute -left-[45px] top-2 w-6 h-6 rounded-full bg-romantic-600 border-4 border-black shadow-[0_0_15px_rgba(225,29,72,0.5)]" />
                        <div className="text-romantic-400 font-bold text-sm mb-1 uppercase tracking-widest">
                            {event.date}
                        </div>
                        <h3 className="text-white text-xl font-playfair mb-1">{event.title}</h3>
                        <p className="text-white/60 text-sm leading-relaxed">{event.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Finale Trigger? */}
            <motion.div
                className="mt-16 p-8 glass rounded-2xl text-center border-romantic-500/30"
                whileHover={{ scale: 1.02 }}
            >
                <p className="text-romantic-200 font-playfair italic text-lg opacity-80">
                    "And many more chapters yet to be written..."
                </p>
            </motion.div>
        </div>
    );
};

export default Timeline;
