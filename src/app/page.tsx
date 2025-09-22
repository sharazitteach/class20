import React from 'react'

const page = () => {
  return (
    <div>
       <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white p-4">Travel Page</div>

      <div className="flex flex-col md:flex-row p-6 gap-4">
        <div className="flex-1">
          <img src="/shari.jpg" alt="Beach" className="rounded" />
        </div>
        <div className="flex-1 flex items-center justify-center bg-white p-4 shadow">
          <p>Travel around the world and explore new beaches and cultures.</p>
        </div>
        <div className="flex-1">
          <img src="/shari.jpg" alt="Mountain" className="rounded" />
        </div>
      </div>
    </div>
    </div>
  )
}

export default page
