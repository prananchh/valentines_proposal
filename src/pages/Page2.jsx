import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const Page2 = () => {
    const navigate = useNavigate();

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center' }}
            >
                <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
                    So I guess you already know what this is for...
                </h1>
                <button onClick={() => navigate('/page3')}>Next 🌹</button>
            </motion.div>
        </Layout>
    );
};

export default Page2;
