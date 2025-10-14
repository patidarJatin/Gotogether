import React from 'react'

const Main = () => {
  return (
    <div className='px-[7%]'>
      <h1 className='text-3xl font-sans font-bold mt-10 mb-5 '>Book your trip on your phone or computer</h1>
      <div className='flex '>
        {/* part 1 */}
        <div className='flex flex-col gap-10'>
        <img className=' h-44 w-80 rounded-md overflow-hidden' src="generated-image.png" alt="" />
        <img className=' h-44 w-80 rounded-md overflow-hidden' src="generated-image.png" alt="" />
        <img className=' h-44 w-80 rounded-md overflow-hidden' src="generated-image.png" alt="" />
        </div>
        {/* part 2 */}
        <div className='px-8'> 
          <div className='w-2 h-2 bg-gray-800 mx-3.5'></div>
          <div className='w-0.5 h-55 bg-gray-800 mx-4'></div>
          <div className='w-2 h-2 bg-gray-800 mx-3.5'></div>
          <div className='w-0.5 h-55 bg-gray-800 mx-4'></div>
          <div className='w-2 h-2 bg-gray-800 mx-3.5'></div>
          
        </div>
        {/* part 3 */}
        <div className='w-[70%]'>
        <ol className='flex flex-col gap-42'>
            <li>1. Add your trip detail
             <h1>Enter your pickup spot and destination and check prices for your trip</h1>
            </li>
            <li>2. Add your trip detail
             <h1>Enter your pickup spot and destination and check prices for your trip</h1>
            </li>
            <li>3. Add your trip detail
             <h1>Enter your pickup spot and destination and check prices for your trip</h1>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default Main

