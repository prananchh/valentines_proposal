import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const Page4 = () => {
    const navigate = useNavigate();
    const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });

    const moveNoButton = () => {
        const x = Math.random() * 200 - 100; // Random x between -100 and 100
        const y = Math.random() * 200 - 100; // Random y between -100 and 100
        setNoButtonPosition({ x, y });
    };

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center' }}
            >
                <h1 style={{ fontSize: '3rem', marginBottom: '3rem', color: '#d32f2f' }}>
                    Devanshi Patel, will you be my valentine? 🌹
                </h1>
                <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', alignItems: 'center' }}>
                    <button
                        onClick={() => navigate('/page5')}
                        style={{ fontSize: '1.5rem', padding: '1rem 3rem', backgroundColor: '#4caf50' }}
                    >
                        Yes! 💖
                    </button>

                    <motion.button
                        animate={noButtonPosition}
                        onHoverStart={moveNoButton}
                        onClick={moveNoButton}
                        style={{
                            fontSize: '1rem',
                            padding: '0.8rem 2rem',
                            backgroundColor: '#9e9e9e',
                        }}
                    >
                        No 😢
                    </motion.button>
                </div>
            </motion.div>
        </Layout>
    );
};

export default Page4;
