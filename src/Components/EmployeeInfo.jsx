function EmployeeInfo(){
    return(
                  <div>
                        <h6 className="font-bold">Personal Information</h6>
                        {/* div for holding all the input fieldds */}
                        <div>
                          {/* 1 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Profile Pic</label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[350px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              <button className="bg-white w-[100px] rounded-lg cursor-not-allowed" disabled>Actions</button>
                              </div> 
                              <p className="text-[12px]">Maximum allowed file size is 2MB</p>
                              </div>
                             </div>
                             {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Salutation</label>
                            <div> 
                              <div className="flex gap-0">
                              <select name="#" id="salutation" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none">
                                <option className="text-[12px]" disabled>Select Salutation</option>
                                <option className="text-[12px]">Mr</option>
                                <option className="text-[12px]">Mrs</option>
                                <option className="text-[12px]" selected>Miss</option>
                                <option className="text-[12px]">Ms</option>
                                <option className="text-[12px]">Dr</option>
                              </select>
                              </div> 
                             </div>
                              </div>
                             {/* 3*/}
                              <div className="p-[15px] bg-[#F9F9F9] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">First Name <span className="text-red-800">*</span></label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="Laiba"/>
                              </div> 
                             </div>
                              </div>
                               {/* 4*/}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Middle Name</label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="Laiba"/>
                              </div> 
                             </div>
                              </div>
                               {/*5*/}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Last Name</label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="Laiba"/>
                              </div> 
                             </div>
                              </div>
                               {/*6*/}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Father's/Husband's Name</label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="Laiba"/>
                              </div> 
                             </div>
                              </div>
                               {/* 7*/}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Mother's Name</label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="Laiba"/>
                              </div> 
                             </div>
                              </div>
                              {/* 8 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Gender</label>
                            <div> 
                              <div className="flex gap-0">
                              <select name="#" id="gender" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none">
                                <option className="text-[12px]" disabled>Select Gender</option>
                                <option className="text-[12px]">Male</option>
                                <option className="text-[12px]" selected>Female</option>
                                <option className="text-[12px]">Other</option>
                              </select>
                              </div> 
                             </div>
                              </div>
                              {/* 9 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="dateOfBirth" className="text-[15px]">D.O.B <span className="text-red-800">*</span></label>
                            <div> 
                              <div className="flex gap-0">
                              <input type="date" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="Laiba"/>
                              </div> 
                             </div>
                              </div>
                               {/* 11 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Marital Status</label>
                            <div> 
                              <div className="flex gap-0">
                             <select name="#" id="gender" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none">
                                <option className="text-[12px]" disabled>Select Marital Status</option>
                                <option className="text-[12px]">Widowed</option>
                                <option className="text-[12px]" selected>Married</option>
                                <option className="text-[12px]">Divorced</option>
                                <option className="text-[12px]">Single</option>
                                <option className="text-[12px]">Separated</option>
                              </select>
                              </div> 
                             </div>
                              </div>
                              {/* 12 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Religions</label>
                            <div> 
                              <div className="flex gap-0">
                             <select name="#" id="religion" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none">
                                <option className="text-[12px]" disabled>Select Religions</option>
                                <option className="text-[12px]">Hindu</option>
                                <option className="text-[12px]" selected>Muslim</option>
                                <option className="text-[12px]">Chinese</option>
                                <option className="text-[12px]">American</option>
                                <option className="text-[12px]">Christian</option>
                              </select>
                              </div> 
                             </div>
                              </div>
                               {/* 13 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Nationality</label>
                            <div> 
                              <div className="flex gap-0">
                             <select name="#" id="religion" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none">
                                <option className="text-[12px]" disabled>Select Nationality</option>
                                <option className="text-[12px]">Nigerian</option>
                                <option className="text-[12px]" selected>Pakistani</option>
                                <option className="text-[12px]">Chinese</option>
                                <option className="text-[12px]">Omani</option>
                                <option className="text-[12px]">Palestinian</option>
                              </select>
                              </div> 
                             </div>
                              </div>
                               {/* 13 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Blood Group</label>
                            <div> 
                              <div className="flex gap-0">
                             <select name="#" id="religion" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none">
                                <option className="text-[12px]" disabled>Select Blood Group</option>
                                <option className="text-[12px]">Unknown</option>
                                <option className="text-[12px]" selected>B&#8314;</option>
                                <option className="text-[12px]">B &#8315;</option>
                                <option className="text-[12px]">A &#8314;</option>
                                <option className="text-[12px]">A &#8315;</option>
                              </select>
                              </div> 
                             </div>
                              </div>
                              <h6 className="font-bold mt-[10px]">Quick Contacts</h6>
                              <div>
                                 <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Mobile Number</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="phone" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Landline No.</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="phone" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 3*/}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Email</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="email" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="xyz..@gmail.com"/>
                              </div> 
                             </div>
                             
                              </div>
                              </div>
                              <h6 className="font-bold mt-[10px]">CNIC</h6>
                              <div>
                                 <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">CNIC No. <span className="text-red-800">*</span> </label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">CNIC Attatchment</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="file" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 3*/}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">CNIC Issuance Date</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="date" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              </div> 
                             </div>
                             
                              </div>
                               {/* 4*/}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">CNIC Expiry Date</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="date" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              </div> 
                             </div>
                             
                              </div>
                              </div>
                               <h6 className="font-bold mt-[10px]">Passport</h6>
                              <div>
                                 <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="pasportNmber" className="text-[15px]">Passport No.</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Passport Attatchment</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="file" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 3*/}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="profilePic" className="text-[15px]">Passport Issuance Date</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="date" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              </div> 
                             </div>
                              </div>
                              
                              </div>
                               <h6 className="font-bold mt-[10px]">Driving License</h6>
                              <div>
                                 <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="licenseNmber" className="text-[15px]">Driving License No.</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="text" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="pasportAttatchment" className="text-[15px]">Driving License Attatchment</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="file" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none" />
                              </div> 
                             </div>
                              </div>
                              {/* 3*/}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="licenseExpireDate" className="text-[15px]">Driving License Expiry Date</label>
                            <div> 
                              <div className="flex gap-0">
                                 <input type="date" className="border border-1 p-[4px] w-full sm:w-[450px] border-gray-200 focus:border-gray-300 focus:outline-none"/>
                              </div> 
                             </div>
                             
                              </div>
                              
                              </div>
                              
                              
                        </div>
                      </div>
    )
}
export default EmployeeInfo;