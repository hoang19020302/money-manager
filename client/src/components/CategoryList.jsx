import { Pencil, Trash2 } from "lucide-react";

const CategoryList = ({ categories, onEdit, onDelete }) => {
  if (!categories || categories.length === 0) {
    return <p className="text-center text-gray-500 py-10">No categories yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left border-b text-gray-500">
            <th className="pb-3">#</th>
            <th className="pb-3">Name</th>
            <th className="pb-3">Type</th>
            <th className="pb-3">Icon</th>
            <th className="pb-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat, idx) => (
            <tr key={cat.id} className="border-b hover:bg-gray-50">
              <td className="py-3">{idx + 1}</td>
              <td className="py-3 font-medium text-gray-800">{cat.name}</td>
              <td className="py-3 capitalize text-gray-600">{cat.type}</td>
              <td className="py-3">{cat.icon || "-"}</td>
              <td className="py-3 text-right">
                {/* Delete */}
                <button
                  onClick={() => onDelete(cat)}
                  className="text-red-600 hover:text-red-800 font-medium flex items-center gap-1 float-right mr-2"
                >
                  <Trash2 size={14} /> Delete
                </button>
                <button
                  onClick={() => onEdit(cat)}
                  className="text-purple-600 hover:text-purple-800 font-medium flex items-center gap-1 float-right mr-2"
                >
                  <Pencil size={14} /> Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CategoryList;
