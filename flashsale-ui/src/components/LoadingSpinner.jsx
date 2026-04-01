import React from 'react';

const LoadingSpinner = ({ size = 40, color = '#ee4d2d' }) => {
    return (
        <div className="flex justify-center items-center">
            <div
                style={{ width: size, height: size, borderColor: `${color} transparent ${color} transparent` }}
                className="animate-spin rounded-full border-4 border-solid"
            />
        </div>
    );
};

export default LoadingSpinner;