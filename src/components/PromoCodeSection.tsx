import React, { useState, useEffect } from 'react';
import { PromoCode } from '../types';
import { promoCodeApiService } from '../services/api';
import PromoCodeForm from './PromoCodeForm';
import PromoCodeList from './PromoCodeList';
import { Plus, RefreshCw } from 'lucide-react';

const PromoCodeSection: React.FC = () => {
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [unusedPromoCodes, setUnusedPromoCodes] = useState<PromoCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'unused'>('all');

  const fetchPromoCodes = async () => {
    try {
      setLoading(true);
      setError(null);
      const [all, unused] = await Promise.all([
        promoCodeApiService.getAll(),
        promoCodeApiService.getUnused(),
      ]);
      setPromoCodes(Array.isArray(all) ? all : []);
      setUnusedPromoCodes(Array.isArray(unused) ? unused : []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка загрузки промокодов');
      console.error('Error fetching promoCodes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPromoCodes();
  }, []);

  const handleCreate = async (data: { code: string; isActive?: boolean }) => {
    await promoCodeApiService.create(data);
    await fetchPromoCodes();
    setShowForm(false);
  };

  const handleToggle = async (id: string) => {
    try {
      setActionLoading(true);
      await promoCodeApiService.toggle(id);
      await fetchPromoCodes();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при изменении статуса');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setActionLoading(true);
      await promoCodeApiService.delete(id);
      await fetchPromoCodes();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при удалении');
    } finally {
      setActionLoading(false);
    }
  };

  const currentPromoCodes = activeTab === 'all' ? promoCodes : unusedPromoCodes;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Промокоды</h2>
        <div className="flex gap-3">
          <button
            onClick={fetchPromoCodes}
            disabled={loading || actionLoading}
            className="btn-secondary flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Обновить
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Создать промокод
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {showForm && (
        <PromoCodeForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('all')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'all'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Все промокоды ({promoCodes.length})
            </button>
            <button
              onClick={() => setActiveTab('unused')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'unused'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Неиспользованные ({unusedPromoCodes.length})
            </button>
          </nav>
        </div>
      </div>

      {loading ? (
        <div className="card p-8 text-center">
          <RefreshCw className="w-8 h-8 text-gray-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Загрузка промокодов...</p>
        </div>
      ) : (
        <PromoCodeList
          promoCodes={currentPromoCodes}
          onToggle={handleToggle}
          onDelete={handleDelete}
          loading={actionLoading}
        />
      )}
    </div>
  );
};

export default PromoCodeSection;
