import { Plus } from 'lucide-react';
import Dashboard from '../components/Dashboard';
import CategoryList from '../components/CategoryList';
import { useEffect, useState } from 'react';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPOINTS } from '../util/apiEndpoints';
import toast from 'react-hot-toast';
import Modal from '../components/Modal';
import AddCategoryForm from '../components/AddCategoryForm';
const Category = () => {
    const [loading, setLoading] = useState(false);
    const [categoryData, setCategoryData] = useState([]);
    const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);
    const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const fetchCategory = async () => {
        if (loading) return;

        try {
            setLoading(true);
            const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_CATEGORY);
            if (response.status === 200) {
                setCategoryData(response.data);
            }
        } catch (error) {
            console.error(error.message);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchCategory();
    }, []);
    return ( 
        <div>
            <Dashboard activeMenu="Category">
                <div className="my-5 mx-auto">
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-2xl font-semibold">Category</h2>
                        <button
                            className="add-btn flex items-center gap-1"
                            onClick={() => setOpenAddCategoryModal(true)}
                        >
                            <Plus size={15} />
                            Add category
                        </button>
                    </div>
                    <CategoryList categories={categoryData} />
                    <Modal 
                        isOpen={openAddCategoryModal}
                        onClose={() => setOpenAddCategoryModal(false)}
                        title="Add Category"
                    >
                        <AddCategoryForm />
                    </Modal>
                    <Modal 
                        isOpen={openEditCategoryModal}
                        onClose={() => setOpenEditCategoryModal(false)}
                        title="Edit Category"
                    >
                        Edit Category
                    </Modal>
                </div>
            </Dashboard>
        </div>
     );
}
 
export default Category
;