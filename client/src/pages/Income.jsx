import { useState, useEffect } from 'react';
import { Download, LoaderCircle, Mail, Plus } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Dashboard from '../components/Dashboard';
import Modal from '../components/Modal';
import IncomeList from '../components/IncomeList';
import IncomeForm from '../components/IncomeForm';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

const Income = () => {
    const [loading, setLoading] = useState(false);
    const [loadingDownload, setLoadingDownload] = useState(false);
    const [loadingSend, setLoadingSend] = useState(false);
    const [incomes, setIncomes] = useState([]);
    const [chartData, setChartData] = useState([]);
    const [totalIncome, setTotalIncome] = useState(0);
    const [openModal, setOpenModal] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [incomeToDelete, setIncomeToDelete] = useState(null);

    const fetchIncomes = async () => {
        if (loading) return;
        try {
            setLoading(true);
            const res = await axiosConfig.get(API_ENDPOINTS.GET_INCOME);
            if (res.status === 200) setIncomes(res.data);
            // Tính tổng
            const total = res.data.reduce(
                (sum, income) => sum + parseFloat(income.amount || 0),
                0,
            );
            setTotalIncome(total);
            // Gom nhóm theo ngày
            const grouped = res.data.reduce((acc, income) => {
                const date = income.date || 'Unknown';
                acc[date] = (acc[date] || 0) + parseFloat(income.amount || 0);
                return acc;
            }, {});

            // Chuyển thành mảng cho recharts
            const formatted = Object.entries(grouped).map(([date, amount]) => ({
                date,
                amount,
            }));

            // Sắp xếp theo ngày tăng dần
            formatted.sort((a, b) => new Date(a.date) - new Date(b.date));
            setChartData(formatted);
        } catch (err) {
            toast.error(err.message || 'Failed to fetch incomes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIncomes();
    }, []);

    return (
        <Dashboard activeMenu="Income">
            <div className="mx-auto my-6 max-w-5xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">
                        Incomes
                    </h2>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setOpenModal(true)}
                            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md shadow-sm transition"
                        >
                            <Plus size={16} /> Add Income
                        </button>
                        {/* Download Excel */}
                        <button
                            onClick={async () => {
                                try {
                                    setLoadingDownload(true);
                                    const res = await axiosConfig.get(
                                        API_ENDPOINTS.DOWNLOAD_INCOME_EXCEL,
                                        {
                                            responseType: 'blob', // quan trọng để nhận file
                                        },
                                    );
                                    const url = window.URL.createObjectURL(
                                        new Blob([res.data]),
                                    );
                                    const link = document.createElement('a');
                                    link.href = url;
                                    link.setAttribute(
                                        'download',
                                        'income.xlsx',
                                    );
                                    document.body.appendChild(link);
                                    link.click();
                                    link.remove();
                                    toast.success(
                                        'Downloaded income.xlsx successfully',
                                    );
                                } catch (err) {
                                    toast.error('Failed to download Excel');
                                    console.error(err);
                                } finally {
                                    setLoadingDownload(false);
                                }
                            }}
                            disabled={loadingDownload}
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors disabled:opacity-50 cursor-pointer"
                        >
                            {loadingDownload ? (
                                <LoaderCircle
                                    className="animate-spin"
                                    size={16}
                                />
                            ) : (
                                <Download size={16} />
                            )}
                            <span>Download Excel</span>
                        </button>

                        {/* Send Email */}
                        <button
                            onClick={async () => {
                                try {
                                    setLoadingSend(true);
                                    await axiosConfig.get(
                                        API_ENDPOINTS.SEND_INCOME_EXCEL,
                                    );
                                    toast.success(
                                        'Income report sent to your email!',
                                    );
                                } catch (err) {
                                    toast.error('Failed to send email');
                                    console.error(err);
                                } finally {
                                    setLoadingSend(false);
                                }
                            }}
                            disabled={loadingSend}
                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors disabled:opacity-50 cursor-pointer"
                        >
                            {loadingSend ? (
                                <LoaderCircle
                                    className="animate-spin"
                                    size={16}
                                />
                            ) : (
                                <Mail size={16} />
                            )}
                            <span>Send to Email</span>
                        </button>
                    </div>
                </div>

                {/* Summary Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl p-5 shadow-sm flex flex-col justify-center">
                        <p className="text-sm uppercase opacity-80">
                            Total Income (This Month)
                        </p>
                        <h3 className="text-3xl font-semibold mt-2">
                            ${totalIncome.toLocaleString()}
                        </h3>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                        <p className="text-gray-600 text-sm font-medium mb-3">
                            Income Trend (by Date)
                        </p>
                        {chartData.length > 0 ? (
                            <div className="w-full h-56">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="#eee"
                                        />
                                        <XAxis
                                            dataKey="date"
                                            tick={{ fontSize: 12 }}
                                            tickMargin={8}
                                            stroke="#888"
                                        />
                                        <YAxis
                                            tickFormatter={(v) => `$${v}`}
                                            tick={{ fontSize: 12 }}
                                            stroke="#888"
                                        />
                                        <Tooltip
                                            formatter={(value) => [
                                                `$${value}`,
                                                'Amount',
                                            ]}
                                            labelStyle={{ fontWeight: 'bold' }}
                                        />
                                        <Bar
                                            dataKey="amount"
                                            fill="#8b5cf6"
                                            radius={[6, 6, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (
                            <p className="text-gray-400 text-center text-sm mt-8">
                                No income data yet.
                            </p>
                        )}
                    </div>
                </div>

                {/* Income List */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
                    {loading ? (
                        <div className="text-center text-gray-500 py-10">
                            Loading incomes...
                        </div>
                    ) : (
                        <IncomeList
                            incomes={incomes}
                            onDelete={(income) => {
                                setIncomeToDelete(income);
                                setConfirmDelete(true);
                            }}
                        />
                    )}
                </div>

                {/* Add Income Modal */}
                <Modal
                    isOpen={openModal}
                    onClose={() => setOpenModal(false)}
                    title="Add Income"
                >
                    <IncomeForm
                        onSuccess={() => {
                            setOpenModal(false);
                            fetchIncomes();
                        }}
                    />
                </Modal>

                {/* Confirm Delete Modal */}
                <Modal
                    isOpen={confirmDelete}
                    onClose={() => setConfirmDelete(false)}
                    title="Delete Income"
                >
                    <div className="space-y-4">
                        <p className="text-gray-700">
                            Are you sure you want to delete{' '}
                            <strong>{incomeToDelete?.name}</strong>?
                        </p>
                        <div className="flex justify-end gap-3 mt-5">
                            <button
                                onClick={() => setConfirmDelete(false)}
                                className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={async () => {
                                    try {
                                        await axiosConfig.delete(
                                            `${API_ENDPOINTS.DELETE_INCOME}/${incomeToDelete.id}`,
                                        );
                                        toast.success(
                                            'Income deleted successfully',
                                        );
                                        setConfirmDelete(false);
                                        fetchIncomes();
                                    } catch (error) {
                                        toast.error(
                                            error.message ||
                                                'Failed to delete income',
                                        );
                                    }
                                }}
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </Modal>
            </div>
        </Dashboard>
    );
};

export default Income;
