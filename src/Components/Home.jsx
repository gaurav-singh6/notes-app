import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes ,removeFromPastes } from "../Redux/pasteSlice";
import toast from "react-hot-toast";
import { Copy, PlusCircle } from "lucide-react";
const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParamas, setSearchParamas] = useSearchParams();
  const pasteId = searchParamas.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);



     //for Edit part
  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((P) => P._id === pasteId);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteId]);
 
 
 
  function createPaste(){

    //checking the notes can,t created blank 
    if(!title.trim()|| !value.trim()){
      return (toast.error(" Title and content are requried", {
                    position: "top-right",
                  }));
    }
    
    //prevent the  to created duplicate  notes
      const isDupilcate = allPastes.some(
      (p)=> p.title.trim().toLowerCase() === title.trim().toLowerCase()&&
          p._id!== pasteId //=> used to allow editing feature 
    )     
    
    if (isDupilcate)
      {
        return (toast.error("Note is already exist",{
            position:"top-right",
        }));      
      }
    

    else {
    const paste = {
      title: title,
      content: value,
      _id:
        pasteId ||
        Date.now().toString(36) + Math.random().toString(36).substring(2),
      createdAt: new Date().toISOString(),
    };
    
    if (pasteId) {
      //update
      dispatch(updateToPastes(paste));
    } else {
      //Create
      dispatch(addToPastes(paste));
    }
    
    //after creation or updation
    setTitle("");
    setValue("");

    // Remove the pasteId from the URL after creating/updating a paste
    setSearchParamas({});
  

  }
 } 
  
  function resetpaste(pasteId){
    dispatch(removeFromPastes(pasteId))
    setTitle("")  
    setValue("")
    setSearchParamas({}); 
  }
  
  
 
  
  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-5 items-start">
        <div className="w-full flex flex-row gap-x-4  justify-between items-center">
          <input
            // Dynamic width based on whether pasteId is present
            className={`${
              pasteId ? "w-[80%]" : "w-[85%]"
            } text-black border border-input rounded-md p-2
            `}
            type="text"
            placeholder="enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            onClick={createPaste}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            {pasteId ? "Update my note" : "Create my note"}
          </button>

          {pasteId && (
            <button
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700"
              onClick={resetpaste}>
              <PlusCircle size={20} />
            </button>
          )}
        </div>
        <div
          className={`w-full flex flex-col items-start  relative rounded bg-opacity-10 border border-[rgba(128,121,121,0,3)] backdrop-blur-2xl`}
        >
          <div
            className={`w-full rounded-t flex items-center justify-between gap-x-4 px-4 py-2 border-b border-[rgba(128,121,121,0.3)]`}
          >
            <div className="w-full flex gap-x-[6px] items-center select-none group">
              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(255,95,87)]" />

              <div
                className={`w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(254,188,46)]`}
              />

              <div className="w-[13px] h-[13px] rounded-full flex items-center justify-center p-[1px] overflow-hidden bg-[rgb(45,200,66)]" />
            </div>

            {/*Circle and Copy btn */}
            <div
              className={`w-fit rounded-t flex items-center justify-between gap-x-4 px-4`}
            >
              {/* Copy button*/}
              <button
                className={`flex justify-center items-center transition-all duration-300 ease-in-out group`}
                onClick={() => {
                  navigator.clipboard.writeText(value);
                  toast.success("Copied to Clipboard", {
                    position: "top-right",
                  });
                }}
              >
                <Copy className="group-hover:text-sucess-500" size={20} />
              </button>
            </div>
          </div>

          {/*TextArea*/}
          <textarea
            value={value}
            placeholder="Write Your Content Here...."
            onChange={(e) => setValue(e.target.value)}
            className="w-full p-3 focus-visible:ring-0 "
              style={{
              caretColor: "#000",
            }}
            rows={20}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
