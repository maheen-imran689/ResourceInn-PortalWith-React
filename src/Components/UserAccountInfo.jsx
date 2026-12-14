import googleAuthenticator from '../assets/Images/googleAuthenticator.png';
import emailAuthentication from '../assets/Images/emailAuthentication.png';
import { Select } from "./Select";
function UserAccountInfo(){
    return(
                  <div>
                      <div>
                        <h6 className="font-bold">User Account Information</h6>
                        </div>
                        {/* div for holding all the input fieldds */}
                        <div>
                          {/* 1 */}
                             <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="Email/UserName" className="text-[15px]">Email/UserName <span className="text-red-800">*</span></label>
                              <div className="flex gap-0 w-[60%]">
                               <input type="text" className="border border-1 p-[4px] w-full sm:w-[100%] border-gray-200 focus:border-gray-300 focus:outline-none" placeholder="General-PR-00001"/>
                              </div> 
                             </div>
                             {/* 2 */}
                              <div className="p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="timeZone" className="text-[15px]">Time Zone <span className="text-red-800">*</span></label>
                            <div className='w-[60%]'> 
                             <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='Payroll' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                             </div>
                              </div>
                            
                               {/* 3 */}
                              <div className="bg-[#F9F9F9] p-[15px] flex flex-col sm:flex-row items-center justify-between mt-[10px]">
                              <label htmlFor="type" className="text-[15px]">Role <span className="text-red-800">*</span></label>
                            <div className='w-[60%]'> 
                              <div className="flex gap-0">
                             <div className="relative w-full border border-1 p-[4px] h-[40px] sm:w-[100%] border-gray-200 flex items-center justify-between focus:border-gray-300 focus:outline-none">
                              <Select mainContext='Payroll' disable ={true} arr={['hkjfg','hkfg']} />
                            </div>
                              </div> 
                             </div>
                              </div>
                             <div className="flex justify-center sm:justify-end mt-[15px]"> 
                              <button className="text-white p-[5px] h-auto rounded-lg w-[80px] bg-[#95D195]">Save</button>
                              </div>
                              
                              <h6 className="font-bold border-b border-b-1 mt-[15px]">Manage MultiFactor Authentication</h6>
                           <div className='flex gap-[10px] flex-col sm:flex-row'>   
                          <div className='flex flex-col gap-[20px]'>  
                            <div className='border-2 h-[120px] border-gray-100 mt-[12px] w-[250px] group flex items-center justify-center hover:bg-gray-300'>  
                                <button className='absolute hidden text-white text-[10px] border-1 border-white w-[80px] group-hover:block rounded-lg hover:outline-1 hover:outline-black p-[5px] bg-[#773CD3]'>Enable</button>
                           <img src={googleAuthenticator} alt="#" className='h-[80px] w-[80px]'/>
                              </div>
                              <p className='text-gray-500 text-center'>Google Authenticator</p>
                              </div>

                                <div className='flex gap-[10px]'>   
                          <div className='flex flex-col gap-[20px]'>  
                            <div className='border-2 h-[120px] border-gray-100 mt-[12px] w-[250px] group flex items-center justify-center hover:bg-gray-300'>  
                                <button className='absolute hidden text-white text-[10px] border-1 border-white w-[80px] group-hover:block rounded-lg hover:outline-1 hover:outline-black p-[5px] bg-[#773CD3]'>Enable</button>
                           <img src={emailAuthentication} alt="#" className='h-[80px] w-[80px]'/>
                              </div>
                              <p className='text-gray-500 text-center'>Email Authentication</p>
                              </div>
                              </div>
                              </div>
                        </div>
                      </div>
    )
}
export default UserAccountInfo;