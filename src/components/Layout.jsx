import React from 'react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '80vh',
                gap: '2rem',
            }}
        >
            {/* Floating hearts background effect could be added here later */}
            <div className="content-container">
                {children}
            </div>
        </motion.div>
    );
};

export default Layout;
