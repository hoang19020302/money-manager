import { useState } from 'react';
import { toast } from 'react-hot-toast';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';
import Dashboard from '../components/Dashboard';
import { Search, Filter as FilterIcon, ArrowDownUp } from 'lucide-react';

const Filter = () => {
    const [type, setType] = useState('income');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [keyword, setKeyword] = useState('');
    const [sortField, setSortField] = useState('date');
    const [sortOrder, setSortOrder] = useState('desc');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState([]);

    const handleFilter = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await axiosConfig.post(API_ENDPOINTS.FILTER, {
                type,
                startDate: startDate || null,
                endDate: endDate || null,
                keyword,
                sortField,
                sortOrder,
            });
            setResults(res.data);
            toast.success(`Filtered ${res.data.length} ${type}s`);
        } catch (err) {
            toast.error(err.message || 'Failed to filter transactions');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dashboard activeMenu="Filter">
            <div className="mx-auto my-6 max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
                        <FilterIcon size={22} /> Filter Transactions
                    </h2>
                </div>

                {/* Filter Form */}
                <form
                    onSubmit={handleFilter}
                    className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 mb-6 space-y-4"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {/* Type */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Type
                            </label>
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="income">Income</option>
                                <option value="expense">Expense</option>
                            </select>
                        </div>

                        {/* Start Date */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Start Date
                            </label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        {/* End Date */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                End Date
                            </label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        {/* Keyword */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Keyword
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search by name..."
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 pl-9 focus:ring-2 focus:ring-purple-500"
                                />
                                <Search
                                    size={16}
                                    className="absolute left-2.5 top-2.5 text-gray-400"
                                />
                            </div>
                        </div>

                        {/* Sort */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1 flex items-center gap-1">
                                <ArrowDownUp size={14} /> Sort by
                            </label>
                            <div className="flex gap-2">
                                <select
                                    value={sortField}
                                    onChange={(e) =>
                                        setSortField(e.target.value)
                                    }
                                    className="border border-gray-300 rounded-md px-2 py-2 flex-1 focus:ring-2 focus:ring-purple-500"
                                >
                                    <option value="date">Date</option>
                                    <option value="amount">Amount</option>
                                    <option value="name">Name</option>
                                </select>
                                <select
                                    value={sortOrder}
                                    onChange={(e) =>
                                        setSortOrder(e.target.value)
                                    }
                                    className="border border-gray-300 rounded-md px-2 py-2 flex-1 focus:ring-2 focus:ring-purple-500"
                                >
                                    <option value="asc">ASC</option>
                                    <option value="desc">DESC</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end mt-3">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-2 rounded-md transition ${loading ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            {loading ? 'Filtering...' : 'Apply Filter'}
                        </button>
                    </div>
                </form>

                {/* Results */}
                <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
                    {results.length === 0 ? (
                        <p className="text-gray-500 text-center py-10">
                            No results found. Try adjusting your filters.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full text-sm">
                                <thead>
                                    <tr className="text-left border-b text-gray-500">
                                        <th className="pb-3">#</th>
                                        <th className="pb-3">Name</th>
                                        <th className="pb-3">Category</th>
                                        <th className="pb-3">Amount</th>
                                        <th className="pb-3">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {results.map((item, idx) => (
                                        <tr
                                            key={item.id}
                                            className="border-b hover:bg-gray-50"
                                        >
                                            <td className="py-3">{idx + 1}</td>
                                            <td className="py-3 flex items-center gap-2">
                                                <span className="text-xl">
                                                    {item.icon}
                                                </span>
                                                <span className="font-medium text-gray-800">
                                                    {item.name}
                                                </span>
                                            </td>
                                            <td className="py-3 text-gray-700">
                                                {item.categoryName}
                                            </td>
                                            <td
                                                className={`py-3 font-medium ${type === 'income'
                                                    ? 'text-green-600'
                                                    : 'text-red-500'
                                                    }`}
                                            >
                                                ${item.amount?.toLocaleString()}
                                            </td>
                                            <td className="py-3 text-gray-600">
                                                {item.date}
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

export default Filter;
