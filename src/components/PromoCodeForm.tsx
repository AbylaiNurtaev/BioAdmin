import React, { useState } from 'react';
import { CreatePromoCodeDto } from '../types';
import { X } from 'lucide-react';

interface PromoCodeFormProps {
  onSubmit: (data: CreatePromoCodeDto) => Promise<void>;
  onCancel: () => void;
}

const PromoCodeForm: React.FC<PromoCodeFormProps> = ({ onSubmit, onCancel }) => {
  const [code, setCode] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!code.trim()) {
      setError('Код промокода обязателен');
      return;
    }

    try {
      setLoading(true);
      await onSubmit({ code: code.trim(), isActive });
      setCode('');
      setIsActive(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при создании промокода');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">Создать промокод</h3>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
            Код промокода
          </label>
          <input
            id="code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            className="input"
            placeholder="Введите код промокода"
            disabled={loading}
            maxLength={50}
          />
        </div>

        <div className="flex items-center">
          <input
            id="isActive"
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="w-4 h-4 text-gray-900 border-gray-300 rounded focus:ring-gray-900"
            disabled={loading}
          />
          <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">
            Активен
          </label>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Создание...' : 'Создать'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
};

export default PromoCodeForm;
