import React from 'react';
import { AlertCircle, Trash2, X } from 'lucide-react';

interface BulkDeleteConfirmModalProps {
  onClose: () => void;
  onConfirm: () => void;
  count: number;
}

export const BulkDeleteConfirmModal: React.FC<BulkDeleteConfirmModalProps> = ({
  onClose,
  onConfirm,
  count
}) => {
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl border border-slate-200 overflow-hidden">
        <div className="p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-rose-100 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
            <AlertCircle className="w-10 h-10 text-rose-600" />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Ești absolut sigur?</h2>
            <p className="text-slate-500 text-sm leading-relaxed">Această acțiune va șterge definitiv cei {count} prospecți selectați. Această operațiune nu poate fi anulată.</p>
          </div>
          <div className="flex flex-col gap-3 pt-4">
            <button 
              onClick={onConfirm}
              className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold hover:bg-rose-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-100"
            >
              <Trash2 className="w-5 h-5" /> Da, șterge tot
            </button>
            <button 
              onClick={onClose}
              className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
            >
              <X className="w-5 h-5" /> Anulează
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
