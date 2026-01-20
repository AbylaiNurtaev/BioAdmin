import { useState, useEffect } from 'react';
import { Metrics } from './types';
import { metricsApi } from './services/api';
import MetricCard from './components/MetricCard';
import LanguageChart from './components/LanguageChart';
import RetentionCard from './components/RetentionCard';
import PromoCodeSection from './components/PromoCodeSection';
import {
    Users,
    Bell,
    Scan,
    Globe,
    UserPlus,
    TrendingUp,
    BarChart3,
    Activity,
    RefreshCw,
    BarChart,
    Ticket,
} from 'lucide-react';

function App() {
    const [metrics, setMetrics] = useState<Metrics | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
    const [activeTab, setActiveTab] = useState<'metrics' | 'promocodes'>('metrics');

    const fetchMetrics = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await metricsApi.getAllMetrics();
            setMetrics(data);
            setLastUpdate(new Date());
        } catch (err) {
            setError('Ошибка загрузки данных. Проверьте подключение к API серверу.');
            console.error('Error fetching metrics:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'metrics') {
            fetchMetrics();
            const interval = setInterval(fetchMetrics, 60000);
            return () => clearInterval(interval);
        }
    }, [activeTab]);

    const formatNumber = (num: number) => {
        return new Intl.NumberFormat('ru-RU').format(num);
    };

    if (loading && !metrics && activeTab === 'metrics') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <RefreshCw className="w-12 h-12 text-gray-400 animate-spin mx-auto mb-4" />
                    <p className="text-gray-600 text-xl">Загрузка метрик...</p>
                </div>
            </div>
        );
    }

    if (error && !metrics && activeTab === 'metrics') {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
                <div className="card p-8 max-w-md text-center">
                    <p className="text-red-600 text-lg mb-4">{error}</p>
                    <button
                        onClick={fetchMetrics}
                        className="btn-primary"
                    >
                        Попробовать снова
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex items-center justify-between py-4">
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                            BioSlim Admin Panel
                        </h1>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setActiveTab('metrics')}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'metrics'
                                    ? 'bg-gray-900 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <BarChart className="w-4 h-4" />
                                <span className="hidden sm:inline">Метрики</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('promocodes')}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${activeTab === 'promocodes'
                                    ? 'bg-gray-900 text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <Ticket className="w-4 h-4" />
                                <span className="hidden sm:inline">Промокоды</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    {activeTab === 'metrics' && (
                        <>
                            <header className="mb-8">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div>
                                        <p className="text-gray-600">
                                            Последнее обновление: {lastUpdate.toLocaleTimeString('ru-RU')}
                                        </p>
                                    </div>
                                    <button
                                        onClick={fetchMetrics}
                                        disabled={loading}
                                        className="btn-secondary flex items-center gap-2 disabled:opacity-50"
                                    >
                                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                                        Обновить
                                    </button>
                                </div>
                            </header>

                            {error && (
                                <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                                    {error}
                                </div>
                            )}

                            {metrics && (
                                <>
                                    {/* Main Metrics Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
                                        <MetricCard
                                            title="Всего пользователей"
                                            value={formatNumber(metrics.totalUsers || 0)}
                                            icon={<Users className="w-6 h-6" />}
                                        />
                                        <MetricCard
                                            title="Подписки на уведомления"
                                            value={formatNumber(metrics.notificationSubscribers || 0)}
                                            icon={<Bell className="w-6 h-6" />}
                                        />
                                        <MetricCard
                                            title="Сканы сегодня"
                                            value={formatNumber(metrics.todayScans || 0)}
                                            icon={<Scan className="w-6 h-6" />}
                                        />
                                        <MetricCard
                                            title="Новых пользователей сегодня"
                                            value={formatNumber(metrics.newUsersToday || 0)}
                                            icon={<UserPlus className="w-6 h-6" />}
                                        />
                                    </div>

                                    {/* Secondary Metrics */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
                                        <MetricCard
                                            title="Среднее сканов на пользователя"
                                            value={metrics.avgScansPerUser ? metrics.avgScansPerUser.toFixed(1) : '0.0'}
                                            icon={<BarChart3 className="w-6 h-6" />}
                                        />
                                        <MetricCard
                                            title="Пользователей с ≥5 сканами"
                                            value={formatNumber(metrics.usersWith5PlusScans || 0)}
                                            icon={<Activity className="w-6 h-6" />}
                                        />
                                        <MetricCard
                                            title="Процент подписок"
                                            value={metrics.totalUsers && metrics.notificationSubscribers
                                                ? `${((metrics.notificationSubscribers / metrics.totalUsers) * 100).toFixed(1)}%`
                                                : '0%'}
                                            icon={<TrendingUp className="w-6 h-6" />}
                                            subtitle="от общего числа"
                                        />
                                    </div>

                                    {/* Charts Section */}
                                    {metrics.languageDistribution && (
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6">
                                            <LanguageChart data={metrics.languageDistribution} />

                                            <div className="card p-4 md:p-6 card-hover">
                                                <h3 className="text-gray-900 text-lg md:text-xl font-bold mb-4 md:mb-6 flex items-center gap-2">
                                                    <Globe className="w-5 h-5 md:w-6 md:h-6" />
                                                    Языковые настройки
                                                </h3>
                                                <div className="space-y-2 md:space-y-3">
                                                    {Object.entries(metrics.languageDistribution).map(([lang, count]) => (
                                                        <div key={lang} className="flex items-center justify-between p-2 md:p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                                            <span className="text-gray-700 font-medium text-sm md:text-base">{lang.toUpperCase()}</span>
                                                            <span className="text-gray-900 font-bold text-base md:text-lg">{formatNumber(count || 0)}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Retention Cards Grid */}
                                    {metrics.retention && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                            {metrics.retention.day2 && (
                                                <RetentionCard
                                                    title="Retention - 2-й день"
                                                    data={metrics.retention.day2}
                                                    day={2}
                                                />
                                            )}
                                            {metrics.retention.day7 && (
                                                <RetentionCard
                                                    title="Retention - 7-й день"
                                                    data={metrics.retention.day7}
                                                    day={7}
                                                />
                                            )}
                                        </div>
                                    )}
                                </>
                            )}
                        </>
                    )}

                    {activeTab === 'promocodes' && <PromoCodeSection />}
                </div>
            </div>
        </div>
    );
}

export default App;
