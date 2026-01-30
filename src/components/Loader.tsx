import React from 'react';

interface LoaderProps {
    size?: 'small' | 'medium' | 'large';
    color?: string;
}

export const Loader: React.FC<LoaderProps> = ({
                                                  size = 'medium',
                                                  color = '#4a90e2'
                                              }) => {
    const sizes = {
        small: '20px',
        medium: '40px',
        large: '60px'
    };

    return (
        <div className="loader-container">
            <div
                className="loader"
                style={{
                    width: sizes[size],
                    height: sizes[size],
                    borderColor: color
                }}
            />
        </div>
    );
};