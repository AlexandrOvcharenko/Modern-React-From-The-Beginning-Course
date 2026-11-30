import { useState } from 'react'
const NoteForm = () => {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [category, setCategory] = useState('Work');
    const [description, setDescription] = useState('');


    return <form className='mb-6'>
        <div className='mb-4'>
            <label htmlFor='priority' className='block font-semibold'>
                Priority
            </label>
            <select
                id='priority'
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm' >
                <option value='Low'>Low</option>
                <option value='Medium'>Medium</option>
                <option value='High'>High</option>
            </select>
        </div>
        <div className='mb-4'>
            <label htmlFor='category' className='block font-semibold'>
                Category
            </label>
            <select
                id='category'
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm' >
                <option value='Work'>Work</option>
                <option value='Personal'>Personal</option>
                <option value='Other'>Other</option>
            </select>
        </div>
        <div className='mb-4'>
            <label htmlFor='description' className='block font-semibold'>
                Description
            </label>
            <textarea
                id='description'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm' ></textarea>
        </div>
        <button
            type='submit'
            className='bg-blue-500 text-white p-2 rounded-md cursor-pointer hover:bg-blue-600' >
            Add Note
        </button>
    </form>
}

export default NoteForm