import {CustomModal} from "./Modal.jsx";
import { useState } from "react";
function Qualifications() {
  const [empExpCreateModel, setEmpExpCreateModel] = useState(false);
  const [educationModel, setEducationModel] = useState(false);
  const [certificationsModel, setCertificationsModel] = useState(false);

  return (
    <div className="h-[100vh]">
      <div className="flex justify-between mt-[20px]">
        <h6 className="font-bold">Experiences</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085] cursor-pointer">
            Refresh
          </button>
          <button className="bg-[#460BA5] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#460BA5] cursor-pointer" onClick={() => setEmpExpCreateModel(true)}>
            Create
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
        <h6 className="font-bold">Educations/Qualifications</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085] cursor-pointer">
            Refresh
          </button>
          <button className="bg-[#460BA5] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#460BA5] cursor-pointer" onClick={() =>setEducationModel(true)}>
            Create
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
      <div className="flex justify-between mt-[20px]">
        <h6 className="font-bold">Certifications</h6>
        <div className="flex gap-[15px]">
          <button className="bg-[#16A085] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#16A085] cursor-pointer">
            Refresh
          </button>
          <button className="bg-[#460BA5] text-[14px] w-[80px] text-white p-[3px] rounded-lg border border-1 border-[#460BA5] cursor-pointer" onClick={() => setCertificationsModel(true)}>
            Create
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

      {empExpCreateModel && 
        <CustomModal headerName="Employee Experience Create">
          <div>
            {/* 1 */}
            <div className="bg-[#F9F9F9] p-[10px] flex justify-between flex-col sm:flex-row mt-[15px]">
              <label htmlFor="empName">
                Employer Name <span className="text-red-800">*</span>
              </label>
                <input type="text" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]" placeholder="Employer Name" />
            </div>
            {/* 2 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="designation">
                Designation <span className="text-red-800">*</span>
              </label>
                <input type="text" placeholder="Designation" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
            </div>
          </div>
            {/* 3 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="companyName">
                Company Name
              </label>
               <input type="text" placeholder="Company Name" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
            </div>
            {/* 4 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="currency">
                Currency
              </label>
              <div className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]">
                <select name="crncy" id="crncy" className="w-[100%] border border-0">
                    <option value="1">1</option>
                    <option value="1">1</option>
                    <option value="1">1</option>
                    <option value="1">1</option>
                </select>
              </div>
            </div>
            {/* 5 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="grossSalary">
                Last Month Gross Salary 
              </label>
              <div className="w-[100%] sm:w-[450px]">
               <input type="text" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"  placeholder="Last Month Gross Salary" />
              </div>
            </div>
             {/* 6 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="country">
                Country
              </label>
              <div className="w-[100%] sm:w-[450px]">
               <input type="text" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"  placeholder="Country" />
              </div>
            </div>
             {/* 7 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="city">
                City
              </label>
              <div className="w-[100%] sm:w-[450px]">
               <input type="text" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"  placeholder="City" />
              </div>
            </div>
             {/*8*/}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor=" currentlyWorking">
                Currently Working
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <input type="checkbox" className="border border-1 border-gray-200"/>
              </div>
            </div>
             {/* 9 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="fromDate">
                From Date <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <input type="date" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
              </div>
            </div>
             {/* 10 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="toDate">
                To Date <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <input type="date" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
              </div>
            </div>
             {/* 11 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="contactPersonName">
                Contact Person Name
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <input type="text" placeholder="Contact Person Name" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
              </div>
            </div>
            {/* 12 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="contactPersonNmbr">
                Contact Person No
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <input type="text" placeholder="Contact Person No"  className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
              </div>
            </div>
             {/* 13 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="contactPersonEmail">
                Contact Person Email
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <input type="email" placeholder="Contact Person Email"  className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
              </div>
            </div>
            {/* 14 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="employerAddress">
                Employer Address
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <textarea name="employerAddress" id="employerAddress" placeholder="employerAddress" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]" rows={3}></textarea>
              </div>
            </div>
             {/* 15 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="attatchment">
                Experience Letter Attatchment
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
                <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[350px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              <button className="bg-white w-[100px] rounded-lg cursor-not-allowed" disabled>Actions</button>
                              </div> 
              </div>
            </div>
             {/* 16 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="reasonForLeaving">
                Reason For Leaving
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <textarea name="employerAddress" id="employerAddress" placeholder="Reason For Leaving" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]" rows={3}></textarea>
              </div>
            </div>
             {/* 17 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="description">
               Description
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <textarea name="employerAddress" id="employerAddress" placeholder="Description" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]" rows={3}></textarea>
              </div>
            </div>
          {/* </div> */}
          <div className="bg-[#F9F9F9] border-t border-t-1 border-gray-100 p-[10px] flex gap-[10px] justify-end mt-[20px]">
            <button className="bg-[#92CE92] text-white p-[5px] rounded-lg border border-1 border-[#92CE92] cursor-pointer">
              Save
            </button>
            <button className="bg-[#E05D6F] text-white p-[5px] rounded-lg border border-1 border-[#E05D6F] cursor-pointer" onClick={() => setEmpExpCreateModel(false)}>
              Cancel
            </button>
          </div>
        </CustomModal>
      }

      {educationModel && <CustomModal headerName="Employee Qualification Create" width="1000px">
          <div>
            {/* 1 */}
            <div className="bg-[#F9F9F9] p-[10px] flex justify-between flex-col sm:flex-row mt-[15px]">
              <label htmlFor=" instituteName">
                Institute Name <span className="text-red-800">*</span>
              </label>
                <input type="text" placeholder="Institute Name" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
            </div>
            {/* 2 */}
            <div className="p-[10px] flex justify-between mt-[15px]">
              <label htmlFor="degree">
                Degree <span className="text-red-800">*</span>
              </label>
             <input type="text" placeholder="Degree" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
            </div>
          </div>
            {/* 3 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="isDegreeCompleted?">
               Is Degree Completed?
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
               <input type="checkbox" className="border border-1 border-gray-200"/>
              </div>
            </div>
            {/* 4 */}
            <div className="p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="fromDate">
                From Date <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
               <input type="date"  className="border-1 border border-gray-100 w-full p-[5px]"/>
              </div>
            </div>
            {/* 5 */}
            <div className="bg-[#F9F9F9] p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="country">
                Country <span className="text-red-800">*</span>
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <input type="text"  className="border-1 border border-gray-100 w-full p-[5px]" placeholder="Country"/>
              </div>
            </div>
            {/* 6 */}
            <div className="p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="city">
               City
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <input type="text"  className="border-1 p-[5px] border border-gray-100 w-full" placeholder="City"/>
              </div>
            </div>
            {/* 7 */}
            <div className="bg-[#F9F9F9] p-[10px] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="degreeAttatchment">
               Degree Attatchment
              </label>
              <div className="w-[100%] sm:w-[450px] flex justify-start">
                <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[350px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              <button className="bg-white w-[100px] rounded-lg cursor-not-allowed" disabled>Actions</button>
                              </div> 
              </div>
            </div>
            {/* 8 */}
            <div className="p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="description">
               Description
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <textarea name="description" id="description" className="border-1 p-[5px] border border-gray-100 w-full" placeholder="Description" rows={3}></textarea>
              </div>
            </div>
          {/* </div> */}
          <div className="bg-[#F9F9F9] border-t border-t-1 border-gray-100 p-[10px] flex gap-[10px] justify-end mt-[15px]">
            <button className="bg-[#92CE92] text-white p-[5px] rounded-lg border border-1 border-[#92CE92] cursor-pointer">
              Save
            </button>
            <button className="bg-[#E05D6F] text-white p-[5px] rounded-lg border border-1 border-[#E05D6F] cursor-pointer" onClick={() => setEducationModel(false)}>
              Cancel
            </button>
          </div>
        </CustomModal> }

              {certificationsModel && <CustomModal headerName="Employee Certification Create" width="1000px">
          <div>
            {/* 1 */}
            <div className="bg-[#F9F9F9] p-[10px] flex justify-between flex-col sm:flex-row mt-[15px]">
              <label htmlFor="Name">
               Name <span className="text-red-800">*</span>
              </label>
                <input type="text" placeholder="Name" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
            </div>
            {/* 2 */}
            <div className="p-[10px] flex justify-between mt-[15px]">
              <label htmlFor="instituteName">
                Institute Name <span className="text-red-800">*</span>
              </label>
             <input type="text" placeholder="Institute Name" className="border border-1 border-gray-200 p-[5px] w-[100%] sm:w-[450px]"/>
            </div>
          </div>
            {/* 3 */}
            <div className="p-[10px] bg-[#F9F9F9] flex flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="certificationDate">
                Certification Date
              </label>
              <div className="w-[100%] sm:w-[450px]">
               <input type="date"  className="border-1 border border-gray-100 w-full p-[5px]"/>
              </div>
            </div>
            {/* 4 */}
            <div className="p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="attatchment">
                Attatchment <span className="text-red-800">*</span>
              </label>
             <div className="w-[100%] sm:w-[450px] flex justify-start">
                <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[350px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              <button className="bg-white border border-1 border-gray-100 w-[100px] cursor-not-allowed" disabled>Actions</button>
                              </div> 
              </div>
            </div>
            {/* 5 */}
            <div className="bg-[#F9F9F9] p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="country">
                Country
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <input type="text"  className="border-1 border border-gray-100 w-full p-[5px]" placeholder="Country"/>
              </div>
            </div>
            {/* 6 */}
            <div className="p-[10px] flex  flex-col sm:flex-row justify-between mt-[15px]">
              <label htmlFor="city">
               City
              </label>
              <div className="w-[100%] sm:w-[450px]">
                <input type="text"  className="border-1 p-[5px] border border-gray-100 w-full" placeholder="City"/>
              </div>
            </div>
       
          {/* </div> */}
          <div className="bg-[#F9F9F9] border-t border-t-1 border-gray-100 p-[10px] flex gap-[10px] justify-end mt-[15px]">
            <button className="bg-[#92CE92] text-white p-[5px] rounded-lg border border-1 border-[#92CE92] cursor-pointer">
              Save
            </button>
            <button className="bg-[#E05D6F] text-white p-[5px] rounded-lg border border-1 border-[#E05D6F] cursor-pointer" onClick={() => setCertificationsModel(false)}>
              Cancel
            </button>
          </div>
        </CustomModal> }

    </div>
  );
}
export default Qualifications;
