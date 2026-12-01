import { useState } from 'react'
import TextInput from './inputs/TextInput'
import SelectInput from './inputs/SelectInput'
import TextAreaInput from './inputs/TextAreaInput'
const emptyForm = {
    title: '',
    priority: 'Medium',
    category: 'Work',
    description: ''
}

const NoteForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState(emptyForm);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const submitForm = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData(emptyForm);
    };

    return <form className='mb-6' onSubmit={submitForm}>
        <TextInput
            label='Title'
            name='title'
            value={formData.title}
            onChange={handleChange}
        />
        <SelectInput
            label='Priority'
            name='priority'
            value={formData.priority}
            onChange={handleChange}
            options={['Low', 'Medium', 'High']}
        />
        <SelectInput
            label='Category'
            name='category'
            value={formData.category}
            onChange={handleChange}
            options={['Work', 'Personal', 'Other']}
        />
        <TextAreaInput
            label='Description'
            name='description'
            value={formData.description}
            onChange={handleChange}
        />
        <button
            type='submit'
            className='bg-blue-500 text-white p-2 rounded-md cursor-pointer hover:bg-blue-600' >
            Add Note
        </button>
    </form>
}

export default NoteForm