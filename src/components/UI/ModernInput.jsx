import React from 'react';
import './ModernInput.css';

const ModernInput = ({ type = 'text', label, placeholder, ...props }) => {
    return (
        <div className="input-group">
            {label && <label className="input-label">{label}</label>}
            <input
                type={type}
                className="glass-input"
                placeholder={placeholder}
                {...props}
            />
            <div className="input-line"></div>
        </div>
    );
};

export default ModernInput;
