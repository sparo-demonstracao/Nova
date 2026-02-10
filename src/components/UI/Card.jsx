import React from 'react';
import './Card.css';

const Card = ({ children, title, className = '', hover = true }) => {
    return (
        <div className={`modern-card glass-panel ${hover ? 'hoverable' : ''} ${className}`}>
            {title && <div className="card-header"><h3>{title}</h3></div>}
            <div className="card-body">
                {children}
            </div>
        </div>
    );
};

export default Card;
