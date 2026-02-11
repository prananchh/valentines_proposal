import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const Page3 = () => {
    const navigate = useNavigate();

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{ textAlign: 'center' }}
            >
                <h1 style={{ fontSize: '2rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                    But wait, go upstairs there is something waiting for you.
                    <br />
                    <span style={{ fontSize: '1.5rem', display: 'block', marginTop: '1rem' }}>
                        If you already got it, you can click next
                    </span>
                </h1>
                <button onClick={() => navigate('/page4')}>Next 🎁</button>
            </motion.div>
        </Layout>
    );
};

export default Page3;
