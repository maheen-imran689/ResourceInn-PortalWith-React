function EmploymentInfo(){
    return(
                  <div>
                        <h6 className="font-bold">Employment</h6>
                        {/* div for holding all the input fieldds */}
                        <div>
                          {/* 1 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Company <span className="text-red-800">*</span> </label>
                              <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="ResourceInn"/>
                              </div>
                             </div>
                             {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="userDefinedCode" className="text-[15px]">User Defined Code</label>
                            <div> 
                              <div className="flex gap-0">
                               <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="709380"/>
                              </div> 
                             </div>
                              </div>
                            
                               {/* 3 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Joining Date <span className="text-red-800">*</span></label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="date" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="Laiba"/>
                              </div> 
                             </div>
                              </div>
                               {/*4 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Probation</label>
                            <div className="w-[32%]"> 
                              {/* <div className=""> */}
                              <input type="checkbox" disabled className="border border-1 p-[4px] border-gray-200"/>
                              {/* </div>  */}
                             </div>
                              </div>
                               {/* 5 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Employee Grade <span className="text-red-800">*</span> </label>
                            {/* <div className="w-[32%]">  */}
                              <div>
                              <input type="text" disabled className="border border-1 p-[4px] border-gray-200 w-full sm:w-[450px]" placeholder="N/A"/>
                              </div> 
                             {/* </div> */}
                              </div>
                               {/* 6 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Area Bounded Employee</label>
                            <div className="w-[32%]"> 
                              <input type="checkbox" disabled className="border border-1 p-[4px] border-gray-200"/>
                             </div>
                              </div>
                               {/* 7 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Is Final Authority?</label>
                            <div className="w-[32%]"> 
                              <input type="checkbox" disabled className="border border-1 p-[4px] border-gray-200"/>
                             </div>
                              </div>
                            {/* 8 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Is Attendance Exempt?</label>
                            <div className="w-[32%]"> 
                              <input type="checkbox" disabled className="border border-1 p-[4px] border-gray-200"/>
                             </div>
                              </div>
                               {/* 9 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Location <span className="text-red-800">*</span></label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="Lahore"/>
                             </div>
                              </div>
                              {/* 10 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Department <span className="text-red-800">*</span></label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="Management"/>
                             </div>
                              </div>
                              {/* 11 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Branch <span className="text-red-800">*</span></label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="HeadQuarter"/>
                             </div>
                              </div>

                              {/* 12 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Designation <span className="text-red-800">*</span></label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="CEO"/>
                             </div>
                              </div>
                               {/* 13 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Job Title <span className="text-red-800">*</span></label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="CEO"/>
                             </div>
                              </div>
                                {/* 14 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Line Manager</label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="Select Line Manager"/>
                             </div>
                              </div>
                                {/* 15 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Final Authority </label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="Select Final Authority"/>
                             </div>
                              </div>
                                {/* 16 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Official Email</label>
                            <div> 
                              <input type="email" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="Select Final Authority"/>
                             </div>
                              </div>
                                {/* 17 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Employee Type</label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="Select Final Authority"/>
                             </div>
                              </div>
                               {/* 18 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Employment Type <span className="text-red-800">*</span></label>
                            <div> 
                              <input type="text" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200" placeholder="Select Final Authority"/>
                             </div>
                              </div>
                            <div className="pb-[40px]">
                                <h6 className="border-b pb-[5px] border-b-1 border-b-gray-100">Groups</h6>
                                <div className="bg-green-100 p-[20px] mt-[20px] border-l border-l-2 border-green-800 flex justify-center items-center">
                                     <p className="text-green-800">No Records Found</p>
                                </div>
                            </div>
                        </div>
                      </div>
    )
}
export default EmploymentInfo;