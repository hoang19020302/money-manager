import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';
import Dashboard from '../components/Dashboard';
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    ArrowDownRight,
    ArrowUpRight,
} from 'lucide-react';
import {
    ResponsiveContainer,
    BarChart,
    PieChart,
    Pie,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
    LineChart,
    Line,
} from 'recharts';

const Home = () => {
    const [loading, setLoading] = useState(false);
    const [dashboard, setDashboard] = useState(null);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const res = await axiosConfig.get(API_ENDPOINTS.DASHBOARD);
            setDashboard(res.data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <Dashboard activeMenu="Dashboard">
                <div className="flex items-center justify-center min-h-[60vh] text-gray-500">
                    Loading dashboard...
                </div>
            </Dashboard>
        );
    }

    if (!dashboard) return null;

    const { totalBalance, totalIncome, totalExpense, recentTransactions } =
        dashboard;

    // Tạo dữ liệu biểu đồ từ recent transactions
    const chartData = recentTransactions.slice(0, 7).map((item) => ({
        date: item.date,
        income: item.type === 'income' ? item.amount : 0,
        expense: item.type === 'expense' ? item.amount : 0,
    }));

    return (
        <Dashboard activeMenu="Dashboard">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 space-y-8">
                {/* --- Stats Cards --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Income */}
                    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Total Income
                            </p>
                            <h2 className="text-2xl font-bold text-green-600 mt-1">
                                ${totalIncome?.toLocaleString() || 0}
                            </h2>
                        </div>
                        <div className="w-10 h-10 bg-green-100 flex items-center justify-center rounded-full">
                            <TrendingUp className="text-green-600" />
                        </div>
                    </div>

                    {/* Expense */}
                    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Total Expense
                            </p>
                            <h2 className="text-2xl font-bold text-red-500 mt-1">
                                ${totalExpense?.toLocaleString() || 0}
                            </h2>
                        </div>
                        <div className="w-10 h-10 bg-red-100 flex items-center justify-center rounded-full">
                            <TrendingDown className="text-red-500" />
                        </div>
                    </div>

                    {/* Balance */}
                    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Current Balance
                            </p>
                            <h2 className="text-2xl font-bold text-purple-600 mt-1">
                                ${totalBalance?.toLocaleString() || 0}
                            </h2>
                        </div>
                        <div className="w-10 h-10 bg-purple-100 flex items-center justify-center rounded-full">
                            <Wallet className="text-purple-600" />
                        </div>
                    </div>
                </div>

                {/* --- Chart Section --- */}
                <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800">
                        Financial Overview
                    </h3>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Bar Chart */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-600 mb-2">
                                Recent Transactions
                            </h4>
                            {chartData.length === 0 ? (
                                <p className="text-gray-500 text-center py-10">
                                    No transaction data yet.
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={chartData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="#eee"
                                        />
                                        <XAxis dataKey="date" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar
                                            dataKey="income"
                                            fill="#22c55e"
                                            name="Income"
                                            radius={[4, 4, 0, 0]}
                                            isAnimationActive={true}
                                        />
                                        <Bar
                                            dataKey="expense"
                                            fill="#ef4444"
                                            name="Expense"
                                            radius={[4, 4, 0, 0]}
                                            isAnimationActive={true}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </div>

                        {/* Pie Chart */}
                        <div className="flex flex-col items-center justify-center">
                            <h4 className="text-sm font-medium text-gray-600 mb-2">
                                Income vs Expense Ratio
                            </h4>

                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Tooltip />
                                    <Legend />
                                    <Pie
                                        dataKey="value"
                                        data={[
                                            {
                                                name: 'Income',
                                                value: Number(
                                                    dashboard.totalIncome || 0,
                                                ),
                                                fill: '#22c55e',
                                            },
                                            {
                                                name: 'Expense',
                                                value: Number(
                                                    dashboard.totalExpense || 0,
                                                ),
                                                fill: '#ef4444',
                                            },
                                        ]}
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        label={({ name, percent }) =>
                                            `${name} ${(percent * 100).toFixed(
                                                1,
                                            )}%`
                                        }
                                        isAnimationActive={true}
                                        animationDuration={1000}
                                    />
                                </PieChart>
                            </ResponsiveContainer>

                            <div className="mt-4 text-center">
                                <p className="text-sm text-gray-600">
                                    <span className="text-green-600 font-medium">
                                        Income
                                    </span>{' '}
                                    vs{' '}
                                    <span className="text-red-500 font-medium">
                                        Expense
                                    </span>{' '}
                                    for this period.
                                </p>
                            </div>
                        </div>

                        {/* Line Chart: Balance trend */}
                        <div>
                            <h4 className="text-sm font-medium text-gray-600 mb-3">
                                Balance Trend
                            </h4>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart
                                    data={chartData.map((d) => ({
                                        ...d,
                                        balance:
                                            (d.income || 0) - (d.expense || 0),
                                    }))}
                                    margin={{
                                        top: 5,
                                        right: 30,
                                        left: 20,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="#eee"
                                    />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <defs>
                                        <linearGradient
                                            id="colorBalance"
                                            x1="0"
                                            y1="0"
                                            x2="0"
                                            y2="1"
                                        >
                                            <stop
                                                offset="5%"
                                                stopColor="#8b5cf6"
                                                stopOpacity={0.8}
                                            />
                                            <stop
                                                offset="95%"
                                                stopColor="#8b5cf6"
                                                stopOpacity={0}
                                            />
                                        </linearGradient>
                                    </defs>
                                    <Line
                                        type="monotone"
                                        dataKey="balance"
                                        stroke="#8b5cf6"
                                        strokeWidth={3}
                                        name="Balance"
                                        dot={{ r: 4 }}
                                        activeDot={{ r: 6 }}
                                        isAnimationActive={true}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* --- Recent Transactions --- */}
                <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">
                            Recent Transactions
                        </h3>
                    </div>

                    {recentTransactions.length === 0 ? (
                        <p className="text-gray-500 text-center py-10">
                            No recent transactions found.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead>
                                    <tr className="text-left border-b text-gray-500">
                                        <th className="pb-3">#</th>
                                        <th className="pb-3">Name</th>
                                        <th className="pb-3">Type</th>
                                        <th className="pb-3">Amount</th>
                                        <th className="pb-3">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentTransactions
                                        .slice(0, 5)
                                        .map((tx, idx) => (
                                            <tr
                                                key={tx.id}
                                                className="border-b hover:bg-gray-50"
                                            >
                                                <td className="py-3">
                                                    {idx + 1}
                                                </td>
                                                <td className="py-3 flex items-center gap-2">
                                                    <span className="text-xl">
                                                        {tx.icon}
                                                    </span>
                                                    <span className="font-medium text-gray-800">
                                                        {tx.name}
                                                    </span>
                                                </td>
                                                <td className="py-3 capitalize">
                                                    {tx.type === 'income' ? (
                                                        <span className="text-green-600 flex items-center gap-1">
                                                            <ArrowUpRight
                                                                size={14}
                                                            />{' '}
                                                            Income
                                                        </span>
                                                    ) : (
                                                        <span className="text-red-500 flex items-center gap-1">
                                                            <ArrowDownRight
                                                                size={14}
                                                            />{' '}
                                                            Expense
                                                        </span>
                                                    )}
                                                </td>
                                                <td
                                                    className={`py-3 font-medium ${
                                                        tx.type === 'income'
                                                            ? 'text-green-600'
                                                            : 'text-red-500'
                                                    }`}
                                                >
                                                    $
                                                    {tx.amount?.toLocaleString()}
                                                </td>
                                                <td className="py-3 text-gray-600">
                                                    {tx.date}
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </Dashboard>
    );
};

export default Home;
