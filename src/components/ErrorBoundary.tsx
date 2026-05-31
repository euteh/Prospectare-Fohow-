import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { ErrorBoundaryProps, ErrorBoundaryState } from '../types';

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-rose-50 p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl text-center border border-rose-100">
            <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-rose-600" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Ups! Ceva n-a mers bine.</h2>
            <p className="text-slate-500 mb-6">Aplicația a întâmpinat o eroare neașteptată. Te rugăm să reîncarci pagina.</p>
            <button 
              onClick={() => window.location.reload()}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Reîncarcă Pagina
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
