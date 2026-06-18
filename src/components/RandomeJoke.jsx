import axios from 'axios'
import { useState } from 'react'

const ApiCall = () => {

    const [data, setData] = useState([]);

    const getData = async () => {
        const response = await axios.get('https://official-joke-api.appspot.com/jokes/random')

        setData([response.data])
    }

  return (
    <div className='flex flex-col gap-5 m-5 border-2 p-4 rounded-2xl h-100'>
        <button onClick={getData} className="bg-red-500 text-white p-4 rounded-2xl w-50 cursor-pointer hover:bg-red-600 flex justify-center mx-auto">Get a random joke</button>

      {data.map((joke) => {
        return <div className='bg-amber-200 p-4 h-full rounded-2xl overflow-scroll'>
            <h1 className='text-2xl text-blue-900 font-bold mb-10'>Setup: <br /> <span className='text-black'>{joke.setup}</span></h1>

            <h2 className='text-2xl text-red-800 font-bold'>Punchline: <br /> <span className='text-red-600'>{joke.punchline}</span></h2>
        </div>
      })}
    </div>
  )
}

export default ApiCall;


