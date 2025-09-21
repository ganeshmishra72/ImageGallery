import React, { useState } from 'react'
import logo from './assets/a.jpg'
import 'remixicon/fonts/remixicon.css'
import axios from 'axios'
const App = () => {

  const [imageData, setImageData] = useState([])
  const handelData = () => {
    axios.get('https://boringapi.com/api/v1/photos')
      .then((res) => {
        console.log(res.data)
        const allImage = res.data.photos

        const randomImage = allImage.sort(() => 0.5 - Math.random())
          .slice(0, 9);

        setImageData(randomImage)
      })
      .catch((err) => console.log(err))
  }
  const handelTheme = () => {

    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className='min-h-lvh bg-gray-200 md:py-8 md:px-24 p-8  dark:bg-gray-950 transition-colors duration-500'>
      <div className='w-full flex gap-1'>
        <button className='bg-blue-500 px-2 text-white py-1 rounded-md cursor-pointer hover:bg-blue-700 transition-all duration-300 w-full' onClick={handelData}>Genrate</button>
        <button className='px-2 rounded-xl bg-black text-white dark:bg-white dark:text-black cursor-pointer'
          onClick={handelTheme}
        ><i className="ri-moon-fill"></i></button>
      </div>
      <div className=' flex flex-wrap justify-center gap-4 mt-5  '>
        {
          imageData.map((item, idx) => (
            <div className=' flex flex-col gap-2 w-xs hover:scale-105 transition-all duration-300' style={{ boxShadow: '0 0 40px rgba(0,0,0,0.3)' }}>

              <img src={item.url} alt="" className='w-xs' />
              <div className='px-4'>
                <p className='text-purple-700 font-semibold'>{item.title}</p>
              </div>
              <div className='px-4'>
                <ul>
                  <li className='font-semibold dark:text-white'>Views: <span className='font-light'>{item.file_size}</span></li>
                  <li className='font-semibold dark:text-white'>Downloads: <span className='font-light'>{item.height}</span></li>
                  <li className='font-semibold dark:text-white'>Likes: <span className='font-light'>{item.id}</span></li>
                </ul>
              </div>
              <div className='px-4 py-4 flex gap-4'>
                <span className='bg-gray-400 rounded-lg text-black py-1 px-2 dark:bg-white dark:text-black'><i className="ri-instagram-fill"></i></span>
                <span className='bg-gray-400 rounded-lg text-black py-1 px-2 dark:bg-white dark:text-black'><i className="ri-facebook-fill"></i></span>
                <span className='bg-gray-400 rounded-lg text-black py-1 px-2 dark:bg-white dark:text-black'><i className="ri-snapchat-fill"></i></span>
              </div>

            </div>
          ))
        }


      </div>
    </div>
  )
}

export default App



