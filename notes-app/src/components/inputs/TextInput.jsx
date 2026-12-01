const TextInput = ({ label, name, value, onChange, required }) => {
  return (
    <div className='mb-4'>
      <label htmlFor={name} className='block font-semibold'>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type='text'
        className='w-full p-2 border rounded-lg'
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  )
}

export default TextInput
