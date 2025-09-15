import React from 'react'
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';



const ViewPaste = () => {
  const {id}=useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.filter((p) => p._id === id)[0];
  console.log(paste);
  return (
    <div className=' mt-10 p-4 border border-gray-300 rounded-2xl'>
      <div className='flex flex-row mb-4 gap-2 place-content-between'>

      <input
        type="text"
        placeholder='Enter title'
        value={paste.title}
        disabled
        // onChange={(e) => setTitle(e.target.value)}
        className='border border-gray-300 rounded-2xl p-2 mb-2'
      />
     {/* <button onClick={createPaste}
     className='border border-gray-300 rounded-2xl p-2  mb-2 text-black font-bold hover:bg-gray-200 transition-colors'>
       {pasteId ? 'Update Paste' : 'Create Paste'}
      </button> */}

      </div>
      

<div>
      <textarea
        placeholder='Enter your content here...'
        value={paste.content}
        disabled
        // onChange={(e) => setValue(e.target.value)}
        className='border border-gray-300 rounded-2xl p-2 w-full h-64'
      />
</div>
    </div>
  )
}

export default ViewPaste