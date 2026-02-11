import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const Page5 = () => {
    const itineraryItems = [
        { time: '2:30 PM', activity: 'I will meet you ❤️' },
        { time: '5:30 PM', activity: 'Go for a lil activity (Surprise!) 🎉' },
        { time: '7:30 PM', activity: 'Romantic Dinner 🍷' },
        { time: '11:00 PM', activity: 'Drop you back in Brampton 🚗' },
    ];

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center', maxWidth: '600px' }}
            >
                <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
                    This will answer all your questions...
                </h1>
                <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#c21e56' }}>Itinerary for Valentines</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
                    {itineraryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.3, duration: 0.5 }}
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                padding: '1.5rem',
                                borderRadius: '15px',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem'
                            }}
                        >
                            <div style={{
                                backgroundColor: '#ff3366',
                                color: 'white',
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontWeight: 'bold',
                                minWidth: '100px',
                                textAlign: 'center'
                            }}>
                                {item.time}
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>
                                {item.activity}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Layout>
    );
};

export default Page5;
