'use client';

import React, { useState } from 'react';
import Hero from './hero';
import AuthModal from './AuthModal';

const HomePage = () => {
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState('login');

    const openLogin = () => {
        setAuthMode('login');
        setIsAuthOpen(true);
    };

    const openSignup = () => {
        setAuthMode('signup');
        setIsAuthOpen(true);
    };

    const closeAuth = () => {
        setIsAuthOpen(false);
    };

    return (
    <>
    <Hero onOpenLogin={openLogin} onOpenSignup={openSignup} />
    <AuthModal isOpen={isAuthOpen} onClose={closeAuth} mode={authMode} />
    </>
);
};

export default HomePage;
