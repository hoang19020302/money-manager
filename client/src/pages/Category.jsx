import { useState, useEffect } from 'react';
import { Plus, LoaderCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Dashboard from '../components/Dashboard';
import Modal from '../components/Modal';
import CategoryList from '../components/CategoryList';
import CategoryForm from '../components/CategoryForm';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';

const Category = () => {
    const [loading, setLoading] = useState(false);
    const [loadingDelete, setLoadingDelete] = useState(false);
    const [categories, setCategories] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const [editCategory, setEditCategory] = useState(null);
    const [filterType, setFilterType] = useState('all');

    const fetchCategories = async () => {
        if (loading) return;
        try {
            setLoading(true);
            let url = API_ENDPOINTS.GET_ALL_CATEGORY;
            if (filterType !== 'all') {
                url = `${API_ENDPOINTS.GET_CATEGORY_BY_TYPE}/${filterType}`;
            }
            const res = await axiosConfig.get(url);
            if (res.status === 200) setCategories(res.data);
        } catch (err) {
            toast.error(err.message || 'Failed to fetch categories');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [filterType]);

    return (
        <Dashboard activeMenu="Category">
            <div className="mx-auto my-6 max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">
                        Categories
                    </h2>
                    <div className="flex items-center gap-2">
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="all">All</option>
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>

                        <button
                            onClick={() => {
                                setEditCategory(null);
                                setOpenModal(true);
                            }}
                            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md shadow-sm transition"
                        >
                            <Plus size={16} /> Add Category
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
                    {loading ? (
                        <div className="text-center text-gray-500 py-10">
                            Loading categories...
                        </div>
                    ) : (
                        <CategoryList
                            categories={categories}
                            onEdit={(cat) => {
                                setEditCategory(cat);
                                setOpenModal(true);
                            }}
                            onDelete={(cat) => {
                                setCategoryToDelete(cat);
                                setConfirmDelete(true);
                            }}
                        />
                    )}
                </div>

                <Modal
                    isOpen={openModal}
                    onClose={() => setOpenModal(false)}
                    title={editCategory ? 'Edit Category' : 'Add Category'}
                >
                    <CategoryForm
                        editMode={!!editCategory}
                        category={editCategory}
                        onSuccess={() => {
                            setOpenModal(false);
                            fetchCategories();
                        }}
                    />
                </Modal>

                <Modal
                    isOpen={confirmDelete}
                    onClose={() => setConfirmDelete(false)}
                    title="Delete Category"
                >
                    <div className="space-y-4">
                        <p className="text-gray-700">
                            Are you sure you want to delete{' '}
                            <strong>{categoryToDelete?.name}</strong>? This
                            action cannot be undone.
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
                                    setLoadingDelete(true);
                                    try {
                                        await axiosConfig.delete(
                                            `${API_ENDPOINTS.DELETE_CATEGORY}/${categoryToDelete.id}`,
                                        );
                                        toast.success(
                                            'Category deleted successfully',
                                        );
                                        setConfirmDelete(false);
                                        fetchCategories();
                                    } catch (error) {
                                        toast.error(
                                            error.message ||
                                                'Failed to delete category',
                                        );
                                    } finally {
                                        setLoadingDelete(false);
                                    }
                                }}
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                            >
                                {loadingDelete ? (
                                    <div className="flex items-center gap-2">
                                        <LoaderCircle
                                            className="animate-spin"
                                            size={16}
                                        />{' '}
                                        <span>Deleting...</span>
                                    </div>
                                ) : (
                                    'Delete'
                                )}
                            </button>
                        </div>
                    </div>
                </Modal>
            </div>
        </Dashboard>
    );
};

export default Category;
