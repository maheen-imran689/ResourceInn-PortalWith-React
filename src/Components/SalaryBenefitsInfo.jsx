import { Select } from "./Select";
function SalaryBenefits(){
    return(
                  <div>
                      <div>
                        <h6 className="font-bold">Salary</h6>
                        </div>
                        {/* div for holding all the input fieldds */}
                        <div>
                          {/* 1 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="Payroll" className="text-[15px]">Do Not Use in Payroll</label>
                              <div className="w-[90%]">
                              <input type="checkbox" className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none cursor-not-allowed" placeholder="ResourceInn"/>
                              </div>
                             </div>
                             {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="userDefinedCode" className="text-[15px]">Payroll</label>
                            <div className="w-[60%]"> 
                              <div className="flex gap-0">
                               <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='Payroll' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                              </div> 
                             </div>
                              </div>
                            
                               {/* 3 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="type" className="text-[15px]">Type</label>
                            <div className="w-[60%]"> 
                              <div className="flex gap-0">
                               <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='Type' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                              </div> 
                             </div>
                              </div>
                               {/*4 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="CompensationType" className="text-[15px]">Compensation Type</label>
                            <div  className="w-[60%]"> 
                              <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='Compensation Type' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                             </div>
                              </div>
                               {/* 5 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">NTN # </label>
                            {/* <div className="w-[32%]">  */}
                              <div  className="w-[60%]">
                               <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='NTN' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                              </div> 
                             {/* </div> */}
                              </div>
                               {/* 6 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Payment Method</label>
                            <div  className="w-[60%]"> 
                              <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='Payment Method' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                             </div>
                              </div>
                               {/* 7 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="Currency" className="text-[15px]">Currency</label>
                            <div className="w-[60%]"> 
                               <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='Currency' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                             </div>
                              </div>
                            {/* 8 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probationSalary" className="text-[15px]">Probation Salary</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed"/>
                             </div>
                              </div>
                               {/* 9 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="grossSalary" className="text-[15px]">Gross Salary <span className="text-red-800">*</span></label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="PKR 50000"/>
                             </div>
                              </div>
                              {/* 10 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Frequency</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="12 Months"/>
                             </div>
                              </div>
                              {/* 11 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="expectedDate" className="text-[15px]">Next Expected Increment Date</label>
                            <div className="w-[60%]"> 
                              <input type="date" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed"/>
                             </div>
                              </div>

                              {/* 12 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="probation" className="text-[15px]">Tax Exempted?</label>
                            <div className="w-[60%]"> 
                              <input type="checkbox" disabled className="border w-full sm:w-[450px] border-1 p-[4px] border-gray-200 cursor-not-allowed"/>
                             </div>
                              </div>
                               {/* 13 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="description" className="text-[15px]">Description</label>
                            <div className="w-[60%]"> 
                              <textarea disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="Description"/>
                             </div>
                              </div>
                              <h6 className="font-bold">Division</h6>
                            <div>  
                               {/* 1 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="grossSalary" className="text-[15px]">Gross Salary</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="50000"/>
                             </div>
                             </div>
                             {/* 2 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="perMinuteSalary" className="text-[15px]">Per Minute Salary</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="3.09"/>
                             </div>
                             </div>
                             {/* 3 */}
                             <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="perDaySalary" className="text-[15px]">Per Day Salary</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="50000"/>
                             </div>
                             </div>
                              {/* 4 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="workableHours" className="text-[15px]">Workable Hours</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="81"/>
                             </div>
                             </div>
                             {/* 5 */}
                             <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="SalaryForForcasting" className="text-[15px]">Salary For Forcasting</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="5000"/>
                             </div>
                             </div>
                             {/* 6 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="workableHours" className="text-[15px]">Worked Hours</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="0"/>
                             </div>
                             </div>
                             {/* 7 */}
                             <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="ClockifyLoggedHours" className="text-[15px]">Clockify Logged Hours</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="0"/>
                             </div>
                             </div>
                             {/* 8 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="workableMins" className="text-[15px]">Clockify Logged Minutes</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="0"/>
                             </div>
                             </div>
                             {/* 9 */}
                             <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="restHours" className="text-[15px]">Weekly Rest Days Worked Hours</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="0"/>
                             </div>
                             </div>
                             {/* 10 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="weeklyWorkedHours" className="text-[15px]">Weekly Worked Hours</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 p-[4px] border-gray-200 cursor-not-allowed" placeholder="0"/>
                             </div>
                             </div>
                             {/* 11 */}
                             <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="workableHours" className="text-[15px]">Payable Hours</label>
                            <div className="w-[60%]"> 
                              <input type="text" disabled className="border w-full sm:w-[100%] border-1 cursor-not-allowed p-[4px] border-gray-200" placeholder="0"/>
                             </div>
                             </div>
                          <div className="bg-[#F9F9F9] h-[35px]"> 

                          </div>
                              </div>
                        </div>
                      </div>
    )
}
export default SalaryBenefits;