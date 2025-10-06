import { Layers2, Pencil, Trash2 } from "lucide-react";

const CategoryList = ({ categories, onEditCategory, onDeleteCategory }) => {
    return ( 
        <div className="container mx-auto p-4">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold">Category Source</h4>
            </div>
            {categories.length === 0 ? (
                <p className="text-gray-500">No categories found</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {categories.map((category) => (
                        <div key={category.id} className="group relative flex items-center bg-white gap-4 p-3 rounded-lg hover:bg-gray-300 shadow-md">
                            {/* Icon/Emoji display */}
                            <div className="w-12 h-12 flex items-center justify-center text-xl text-gray-800 rounded-full">
                                <span className="text-2xl">
                                    {category.icon ? (
                                        <img src={category.icon} alt={category.name} className="w-5 h-5 rounded-full" />
                                    ) : (
                                        <Layers2 className="w-5 h-5" size={24} />
                                    )}
                                </span>
                            </div>
                            <h5 className="text-lg font-semibold mb-2">{category.name}</h5>
                            <p className="text-gray-500">{category.type}</p>
                            <div className="flex justify-end mt-4">
                                <button onClick={() => onEditCategory(category.id)} className="text-blue-500 mr-2">
                                    <Pencil className="w-5 h-5" size={24} />
                                </button>
                                <button onClick={() => onDeleteCategory(category.id)} className="text-red-500">
                                    <Trash2 className="w-5 h-5" size={24} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )
            }
        </div>
     );
}
 
export default CategoryList;