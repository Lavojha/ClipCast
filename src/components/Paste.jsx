import React from 'react'
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { updateToPastes,addToPastes } from '../redux/pasteSlice';
import { useDispatch, useSelector } from 'react-redux';


const Paste = () => {
  const [title, setTitle] = React.useState('');
  const [value, setValue] = React.useState('');
  const [searchParam, setSearchParam] = useSearchParams();

  const pasteId = searchParam.get("pasteId");

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

   // if pasteId is present, we are in edit mode, so we need to populate the fields with existing data
    useEffect(() => {
    if (!pasteId) return;
    const paste = allPastes.find((p) =>p._id === pasteId);
    if (paste) {
      setTitle(paste.title || '');
      setValue(paste.content || '');
    }
  }, [pasteId, allPastes]);

  function createPaste(){
     if (!title.trim() || !value.trim()) {
    alert("Title and content cannot be empty."); // Or use a toast notification
    return; // Stop the function from proceeding
  }
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
       updatedAt: new Date().toISOString(),
    };
  
    if(pasteId){
      //update
      dispatch(updateToPastes(paste));
    }
    else{
      //create
      dispatch(addToPastes(paste));
    }

    // after creation or updation
    setTitle('');
    setValue('');
    setSearchParam({}); 
  }
  return (
    <div className="mt-10 p-4 border border-gray-300 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800">

      <div className='flex flex-row mb-4 gap-2 place-content-between'>

      <input
        type="text"
        placeholder='Enter title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className='border border-gray-300 rounded-2xl p-2 mb-2'
      />
     <button onClick={createPaste}
     className='border border-gray-300 rounded-2xl p-2  mb-2 text-gray-400 font-bold hover:bg-gray-200 hover:text-black transition-colors'>
       {pasteId ? 'Update Note' : 'Create Note'}
      </button>

      </div>
      

<div>
      <textarea
        placeholder='Enter your content here...'
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className='border border-gray-300 rounded-2xl p-2 w-full h-64'
      />
</div>
    </div>
  )
}

export default Paste;