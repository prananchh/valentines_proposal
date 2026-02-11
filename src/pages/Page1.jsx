import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const Page1 = () => {
    const navigate = useNavigate();

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center' }}
            >
                <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Look at how far we've come</h1>
                <button onClick={() => navigate('/page2')}>Next ❤️</button>
            </motion.div>
        </Layout>
    );
};

export default Page1;
