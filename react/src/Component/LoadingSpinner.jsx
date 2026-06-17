import React from 'react';

const LoadingSpinner = ({ size = 'md' }) => {
    const sizeMap = {
        sm: 'h-5 w-5',
        md: 'h-8 w-8',
        lg: 'h-12 w-12',
    };

    return (
        <div
            className={`
                ${sizeMap[size] || sizeMap.md}
                animate-spin
                rounded-full
                border-4
                border-gray-200
                border-t-amber-500
            `}
        />
    );
};

export default LoadingSpinner;
