import { useSelector } from 'react-redux'
import Counter from './components/Counter'

export default function App() {
  const state = useSelector(state => state.count)

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h2 className="text-4xl font-bold mb-8 text-gray-800">
        Counter: <span className="text-blue-600">{state}</span>
      </h2>
      <Counter />
    </div>
  )
}
