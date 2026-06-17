import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const PageLoader = ({ message = 'Loading...' }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] py-20">
            <LoadingSpinner size="lg" />
            <p className="mt-6 text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">
                {message}
            </p>
        </div>
    );
};


export const PageError = ({ message = 'Something went wrong.', onRetry }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Failed to Load</h3>
            <p className="text-sm text-slate-500 max-w-md mb-6">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-amber-500 hover:text-slate-900 transition-all"
                >
                    Try Again
                </button>
            )}
        </div>
    );
};

export default PageLoader;
