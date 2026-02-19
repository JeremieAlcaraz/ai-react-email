import React, { useState, Component, ErrorInfo } from 'react';
import SoftNewsletter from './components/EmailTemplate';

// Error Boundary to catch runtime errors (like Tailwind missing Head)
class ErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center">
          <h2 className="text-red-500 font-bold mb-2">Something went wrong</h2>
          <p className="text-slate-600 mb-4">The email template could not be rendered.</p>
          <pre className="bg-slate-100 p-4 rounded text-xs text-left overflow-auto max-w-2xl mx-auto border border-slate-300">
            {this.state.error?.message}
          </pre>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-slate-800 text-white rounded-md text-sm hover:bg-slate-700"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* App Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-200 to-pink-200 flex items-center justify-center text-sm">
            ☁️
          </div>
          <div>
            <h1 className="text-slate-800 font-bold text-sm">Email Builder</h1>
            <p className="text-slate-500 text-xs">Soft Premium Template</p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="bg-slate-100 p-1 rounded-lg flex items-center gap-1">
          <button
            onClick={() => setViewMode('desktop')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === 'desktop'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Desktop
          </button>
          <button
            onClick={() => setViewMode('mobile')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              viewMode === 'mobile'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Mobile
          </button>
        </div>
        
        <button className="hidden sm:block bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-slate-700 transition-colors">
          Export HTML
        </button>
      </header>

      {/* Main Preview Area */}
      <main className="flex-1 overflow-auto p-4 sm:p-8 flex items-start justify-center">
        <div
          className={`transition-all duration-500 ease-in-out bg-white shadow-2xl overflow-hidden ${
            viewMode === 'mobile' 
              ? 'w-[375px] rounded-[30px] border-[8px] border-slate-800' 
              : 'w-full max-w-[800px] rounded-xl border border-slate-200'
          }`}
          style={{
            isolation: 'isolate'
          }}
        >
            <div className={`w-full h-full bg-white ${viewMode === 'mobile' ? 'min-h-[700px]' : ''}`}>
               <ErrorBoundary>
                  <SoftNewsletter />
               </ErrorBoundary>
            </div>
        </div>
      </main>
      
      {/* Footer Info */}
      <footer className="py-6 text-center text-slate-400 text-xs">
        <p>Preview Mode • @react-email/components • Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;