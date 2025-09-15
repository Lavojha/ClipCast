import React from 'react'
import { removeFromPastes } from '../redux/pasteSlice';
import { useSelector,useDispatch} from 'react-redux';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import {
  Edit2,
  Eye,
  Trash2,
  Copy,
  Share2,
  Twitter,
  Facebook,
  Linkedin,
  MessageCircle,
} from 'lucide-react'; // Icons



const Paste = () => {
   const [showShareOptions, setShowShareOptions] = useState(false);

const pastes = useSelector((state)=>state.paste.pastes);
console.log(pastes);

const [searchTerm, setSearchTerm] = React.useState('');
const dispatch = useDispatch();

const filteredData = pastes.filter(
  (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
);

function handleDelete(pasteId) {
  // Dispatch the removeFromPastes action with the paste ID
  dispatch(removeFromPastes(pasteId));
}
const paste = filteredData[0]; // Assuming you want to share the first paste in the filtered list
  const pasteUrl = `${window.location.origin}/pastes/${paste?._id}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check out this paste",
          text: paste?.content?.slice(0, 100) + "...",
          url: pasteUrl,
        });
        // toast.success("Shared successfully!");
      } catch (error) {
        toast.error("Share cancelled or failed");
      }
    } 
    else {
      setShowShareOptions(!showShareOptions); // fallback to custom options
    }
  };

  // Helper: open social platform & then show toast
  const handleSocialShare = (url, platform) => {
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success(`Shared on ${platform}`);
    setShowShareOptions(false);
  };
  return (
    <div className='min-h-screen  p-6'>
      <div className='max-w-4xl mx-auto'>
       <input
      className='border border-gray-300 rounded-2xl p-2 mt-5 mb-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400'
        type="search"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      </div>
     
      <div className='flex flex-col gap-5'>
      {filteredData.length > 0 &&
      filteredData.map((paste) =>{
        return(
          <div className=' bg-white border border-gray-200 rounded-2xl shadow-sm p-4' key={paste?._id}>
            {/* Header Row*/}
            <div className='flex justify-between items-center'>
            <h2 className='text-lg font-semibold text-gray-800'>  {paste.title}</h2> 
              

              <div className='flex items-center gap-3'>
                 <NavLink to={`/?pasteId=${paste?._id}`}>
                        <button className='p-2 hover:bg-gray-100 rounded-full' >
                         <Edit2 size={18} />
                        </button>
                    </NavLink>
                 

                    <NavLink to={`/pastes/${paste?._id}`}>
                      <button className="p-2 hover:bg-gray-100 rounded-full">
                        <Eye size={18} />
                      </button>
                    </NavLink>


                    <button
                     onClick={() => handleDelete(paste?._id)}
                     className="p-2 hover:bg-red-100 rounded-full text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>

                       <button
                         onClick={() => {
                         navigator.clipboard.writeText(paste?.content);
                         toast.success('Copied to clipboard');
                        }}
                        className="p-2 hover:bg-gray-100 rounded-full"
                      >
                       <Copy size={18} />
                      </button>

                         <button
                          onClick={handleShare}
                          className="p-2 hover:bg-gray-100 rounded-full"
                      >
                         <Share2 size={18} />
                      </button>
                      </div>
              </div>

               {/* Date */}
              <div className="text-xs text-gray-500 mt-1 text-right">
                {new Date(paste.createdAt).toLocaleString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>

               {/* Content */}
              <p className="mt-4 text-gray-700 whitespace-pre-wrap">
                {paste.content}
              </p>

              



                     {showShareOptions && (
        <div className="absolute right-10 mt-2 p-3 bg-white shadow-md rounded-lg flex flex-col gap-2 ">
         <button
                    onClick={() =>
                      handleSocialShare(
                        `https://twitter.com/intent/tweet?text=Check this paste: ${pasteUrl}`,
                        'Twitter'
                      )
                    }
                    className="flex items-center gap-2 text-blue-500 hover:underline"
                  >
                    <Twitter size={16} /> Twitter
                  </button>

         <button
                    onClick={() =>
                      handleSocialShare(
                        `https://api.whatsapp.com/send?text=Check this paste: ${pasteUrl}`,
                        'WhatsApp'
                      )
                    }
                    className="flex items-center gap-2 text-green-500 hover:underline"
                  >
                    <MessageCircle size={16} /> WhatsApp
                  </button>

          <button
                    onClick={() =>
                      handleSocialShare(
                        `https://www.facebook.com/sharer/sharer.php?u=${pasteUrl}`,
                        'Facebook'
                      )
                    }
                    className="flex items-center gap-2 text-blue-600 hover:underline"
                  >
                    <Facebook size={16} /> Facebook
                  </button>


           <button
                    onClick={() =>
                      handleSocialShare(
                        `https://www.linkedin.com/shareArticle?mini=true&url=${pasteUrl}&title=Check this paste`,
                        'LinkedIn'
                      )
                    }
                    className="flex items-center gap-2 text-blue-700 hover:underline"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </button>
        </div>
      )}
          </div>
 ) }
      )}
      </div>
    </div>
  );
};

export default Paste