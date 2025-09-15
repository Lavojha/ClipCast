import React from 'react'
import { removeFromPastes } from '../redux/pasteSlice';
import { useSelector,useDispatch} from 'react-redux';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';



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
    <div>
      <input
      className='border border-gray-300 rounded-2xl p-2 mt-5 mb-2'
        type="search"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className='flex flex-col gap-5'>
      {filteredData.length > 0 &&
      filteredData.map((paste) =>{
        return(
          <div className='border border-gray-300 rounded-2xl p-2' key={paste?._id}>
            <div>
            {paste.title}
             </div>
             <div>
               {paste.content}
             </div>
              <div className='flex flex-row gap-2 mt-2 place-content-evenly'>
                <button >
                  <NavLink to={`/?pasteId=${paste?._id}`}>
                    Edit
                    </NavLink>
                    </button>

                  <button>
                    <NavLink to={`/pastes/${paste?._id}`}>
                      View
                      </NavLink>
                      </button>

                    <button onClick={() => handleDelete(paste?._id)}>Delete</button>

                      <button onClick={() => {navigator.clipboard.writeText(paste?.content)
                        toast.success("Copied to clipboard");
                        }}>Copy</button>

                        <button onClick={handleShare }>Share</button>
                     {showShareOptions && (
        <div className="absolute top-full left-0 mt-2 p-2 bg-white shadow-lg rounded-lg flex flex-col gap-2 z-10">
          <button
            onClick={() =>
              handleSocialShare(
                `https://twitter.com/intent/tweet?text=Check this paste: ${pasteUrl}`,
                "Twitter"
              )
            }
          >
            Twitter
          </button>

          <button
            onClick={() =>
              handleSocialShare(
                `https://api.whatsapp.com/send?text=Check this paste: ${pasteUrl}`,
                "WhatsApp"
              )
            }
          >
            WhatsApp
          </button>

          <button
            onClick={() =>
              handleSocialShare(
                `https://www.facebook.com/sharer/sharer.php?u=${pasteUrl}`,
                "Facebook"
              )
            }
          >
            Facebook
          </button>

          <button
            onClick={() =>
              handleSocialShare(
                `https://www.linkedin.com/shareArticle?mini=true&url=${pasteUrl}&title=Check this paste`,
                "LinkedIn"
              )
            }
          >
            LinkedIn
          </button>
        </div>
      )}

                </div>
              <div className="text-gray-500 text-sm">
               {new Date(paste.createdAt).toLocaleString("en-US", {
                 year: "numeric",
                 month: "short",
                 day: "numeric",
                 hour: "2-digit",
                 minute: "2-digit",
  })}
</div>

          </div>
        )
      }
      )}
      </div>
    
    </div>
  )
}

export default Paste