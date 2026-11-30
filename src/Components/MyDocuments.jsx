import {CustomModal} from "./Modal.jsx";
import { useState } from "react";
function Documents() {
  const [fileAttatchModel, setFileAttatchModel] = useState(false);

  return (
    <div className="h-[100vh]">
      <div className="flex justify-between mt-[20px]">
        <h6 className="font-bold">My Documents</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085] cursor-pointer">
            Refresh
          </button>
          <button className="bg-[#460BA5] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#460BA5] cursor-pointer" onClick={() => setFileAttatchModel(true)}>
            Attatch
          </button>
        </div>
      </div>
      <div>
        <div className="mt-[10px]">
          <div className="bg-[#EAF6EA] border-l border-l-2 border-[#73B85C] flex justify-center items-center p-[14px]">
            <p className="text-[#73B85C]">No Record Found !</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between mt-[50px]">
        <h6 className="font-bold">General Documents</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085] cursor-pointer">
            Refresh
          </button>
        </div>
      </div>
      <div>
        <div className="mt-[10px]">
          <div className="bg-[#EAF6EA] border-l border-l-2 border-[#73B85C] flex justify-center items-center p-[14px]">
            <p className="text-[#73B85C]">No Record Found !</p>
          </div>
        </div>
      </div>

      {fileAttatchModel && 
        <CustomModal headerName="My Document Attach">
          <div>
            {/* 1 */}
            <div className="bg-[#F9F9F9] p-[10px] flex justify-between flex-col sm:flex-row mt-[15px]">
              <label htmlFor="docName">
                Document Name <span className="text-red-800">*</span>
              </label>
                <input type="text" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]" placeholder="Document Name" />
            </div>
            
            {/* 2 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="docType">
                Document Type
              </label>
              <div className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]">
                <select name="docType" id="docType" className="w-[100%] border border-0">
                    <option value="1">1</option>
                    <option value="1">1</option>
                    <option value="1">1</option>
                    <option value="1">1</option>
                </select>
              </div>
            </div>
           </div>
          {/* </div> */}
          <div className="bg-[#F9F9F9] border-t border-t-1 border-gray-100 p-[10px] flex gap-[10px] justify-end mt-[20px] w-[100%] overflow-hidden absolute bottom-0">
            <button className="bg-[#92CE92] text-white p-[5px] rounded-lg border border-1 border-[#92CE92] cursor-pointer">
              Save
            </button>
            <button className="bg-[#E05D6F] text-white p-[5px] rounded-lg border border-1 border-[#E05D6F] cursor-pointer" onClick={() => setFileAttatchModel(false)}>
              Cancel
            </button>
          </div>
        </CustomModal>
      }

    

             
    </div>
  );
}
export default Documents;
