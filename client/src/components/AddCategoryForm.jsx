import { useState } from 'react';
import Input from './Input';
const AddCategoryForm = () => {
    const [category, setCategory] = useState({
        name: '',
        type: '',
        icon: '',
    });
    const categoryTypeOptions = [
        { value: 'income', label: 'Income' },
        { value: 'expense', label: 'Expense' },
    ];
    return (
        <div className="container mx-auto p-4">
            <Input
                value={category.name}
                onChange={
                    (e) =>
                        setCategory({
                            ...category,
                            name: e.target.value,
                        })
                }
                label="Category Name"
                placeholder="e.g: Salary, Groceries, etc."
                type='text'
            />
            <Input
                value={category.type}
                onChange={
                    (e) =>
                        setCategory({
                            ...category,
                            type: e.target.value,
                        })
                }
                label="Category Type"
                placeholder="e.g: Income, Expense, etc."
                options={categoryTypeOptions}
                isSelect={true}
            />
        </div>
    );
};

export default AddCategoryForm;
