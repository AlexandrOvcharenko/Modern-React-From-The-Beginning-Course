import { useEffect } from 'react'
import { useState } from 'react'

const LifecycleLogger = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('LifecycleLogger mounted')

        return () => {
            console.log('LifecycleLogger unmounted')
        }
    }, [])

    useEffect(() => {
        console.log('LifecycleLogger updated')

        return () => {
            debugger;
            console.log('LifecycleLogger updated cleanup')
        }
    }, [count])

    return (
        <div className='logger-container'>
            <h2>LifecycleLogger (Function Component)</h2>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    )
}

export default LifecycleLogger
