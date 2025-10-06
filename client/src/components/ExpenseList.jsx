import { Trash2 } from "lucide-react";

const ExpenseList = ({ expenses, onDelete }) => {
  if (!expenses || expenses.length === 0) {
    return <p className="text-center text-gray-500 py-10">No Expenses this month.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left border-b text-gray-500">
            <th className="pb-3">#</th>
            <th className="pb-3">Name</th>
            <th className="pb-3">Category</th>
            <th className="pb-3">Amount</th>
            <th className="pb-3">Date</th>
            <th className="pb-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((inc, idx) => (
            <tr key={inc.id} className="border-b hover:bg-gray-50">
              <td className="py-3">{idx + 1}</td>
              <td className="py-3 flex items-center gap-2">
                <span className="text-xl">{inc.icon}</span>
                <span className="font-medium text-gray-800">{inc.name}</span>
              </td>
              <td className="py-3 text-gray-700">{inc.categoryName}</td>
              <td className="py-3 font-medium text-green-600">
                ${inc.amount?.toLocaleString()}
              </td>
              <td className="py-3 text-gray-600">{inc.date}</td>
              <td className="py-3 text-right">
                <button
                  onClick={() => onDelete(inc)}
                  className="text-red-500 hover:text-red-700 font-medium inline-flex items-center gap-1"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseList;
