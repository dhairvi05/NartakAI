'use client';
 
import React, { useState, useEffect } from 'react';
import './AuthModal.css';
 
const AuthModal = ({ isOpen, onClose, mode = 'login', onSuccess }) => {
  const [currentMode, setCurrentMode] = useState(mode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
 
  useEffect(() => {
    setCurrentMode(mode);
    setEmail('');
    setPassword('');
    setFullName('');
    setError('');
  }, [mode, isOpen]);
 
  const switchMode = () => {
    setCurrentMode(currentMode === 'login' ? 'signup' : 'login');
    setError('');
    setEmail('');
    setPassword('');
    setFullName('');
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    if (currentMode === 'signup' && !fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
 
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
 
    if (!email.endsWith('@gmail.com')) {
      setError('Please use a valid Gmail address (must end with @gmail.com).');
      return;
    }
 
    // ✅ Successful login/signup
    console.log(`${currentMode} successful!`);
    setError('');
    if (onSuccess) onSuccess(); // notify parent
  };
 
  if (!isOpen) return null;
 
  return (
    <div className={`modal ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="modal-header">
          <h2>{currentMode === 'login' ? 'Welcome back' : 'Create account'}</h2>
          <p>{currentMode === 'login' ? 'Sign in to your account' : 'Start your journey with us'}</p>
        </div>
 
        <form onSubmit={handleSubmit}>
          {currentMode === 'signup' && (
            <div className="form-group">
              <label>Full name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}
 
          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder="you@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
 
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder={currentMode === 'login' ? 'Enter your password' : 'Create a password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
 
          {error && <p className="error-text">{error}</p>}
 
          <button type="submit" className="submit-btn">
            {currentMode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
 
        <div className="switch-text">
          {currentMode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <a onClick={switchMode} style={{ cursor: 'pointer' }}>
            {currentMode === 'login' ? 'Sign up' : 'Sign in'}
          </a>
        </div>
      </div>
    </div>
  );
};
 
export default AuthModal;
 
 