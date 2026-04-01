import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Có lỗi xảy ra</h2>
                    <p className="text-gray-600 mb-6">Vui lòng tải lại trang hoặc liên hệ hỗ trợ.</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-[#ee4d2d] text-white px-6 py-2 rounded-lg hover:bg-[#d73211] transition"
                    >
                        Tải lại trang
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;