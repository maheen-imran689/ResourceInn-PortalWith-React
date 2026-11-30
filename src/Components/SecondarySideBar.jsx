import mainLogo from "../assets/Images/mainLogo.png"
import { useState , useEffect} from "react";
function SecondarySideBar(prop){
    const [subMenu,setSubMenu] = useState(null);
    const [showSubMenu,setShowSubMenu] = useState(false);
    const [opt,setOpt] = useState('');
    let people =[
        {id:1,
            opt:"Profile"},
        {id:2,
            opt:"Hierarchy"},
        {id:3,
            opt:"Employee"},
        {id:4,
            opt:"Organization"},
        {id:5,
            opt:"Asset"},
        {id:6,
            opt:"Salary Revisions"},
        {id:7,
            opt:"Leave Encashment"},
        {id:8,
            opt:"Compliance",
            furtherOpt:[
                {subId:11,
                    subOpt:"Policy Documents"},
                {subId:12,
                    subOpt:"Policy Planner"},
                {subId:13,
                    subOpt:"Attendance Policy"},
                {subId:14,
                    subOpt:"Request Policy"}
            ]
            
        
        },
            
        {id:9,
            opt:"End Of Employment",
        },
        {id:10,
            opt:"Settings",
             furtherOpt:[
                {subId:11,
                    subOpt:"General"},
                {subId:12,
                    subOpt:"Privileges"},
                {subId:13,
                    subOpt:"Checklist"},
                {subId:14,
                    subOpt:"Manage Employee"},
                {subId:15,
                    subOpt:"Policy Management"},
                {subId:16,
                    subOpt:"Manage Employments"},
                {subId:17,
                    subOpt:"Employee Engagement"},
                {subId:18,
                    subOpt:"Employee"},
            ]
        },
    ]
    let payroll =[
        {id:1,
            opt:"Dashboard"},
        {id:2,
            opt:"Payrolls"},
        {id:3,
            opt:"Salary Sheet"},
        {id:4,
            opt:"Payslips"},
        {id:5,
            opt:"Vouchers"},
        {id:6,
            opt:"Final Settlement"},
        {id:7,
            opt:"Balances"},
        {id:8,
            opt:"Balances"},
        {id:9,
            opt:"Reports"},
        {id:10,
            opt:"Settings",
            furtherOpt:[
                {subId:11,
                    subOpt:"General"},
                {subId:12,
                    subOpt:"Tax"},
                {subId:13,
                    subOpt:"Rewards"},
                {subId:14,
                    subOpt:"Pay Component"},
                {subId:15,
                    subOpt:"Account Type"},
                {subId:16,
                    subOpt:"Disbursement Banks"},
            ]
        },
    ]
     let attendance =[
        {id:1,
            opt:"Scheduling"},
        {id:2,
            opt:"Time Sheet"},
        {id:3,
            opt:"Attendance Logs"},
        {id:4,
            opt:"Device Change Approvals"},
        {id:5,
            opt:"Reports",
            furtherOpt:[
                {subId:11,
                    subOpt:"Time"},
            ]
        },
        {id:6,
            opt:"Settings",
            furtherOpt:[
                {subId:11,
                    subOpt:"Types"},
                {subId:12,
                    subOpt:"Restrictions"},
                {subId:13,
                    subOpt:"Holidays"},
            ]
        }
    ]
        let requests =[
        {id:1,
            opt:"Punch",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]
        },
        {id:2,
            opt:"Expense",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
                {subId:13,
                    subOpt:"Settings"}
            ]
        },
        {id:3,
           opt:"Leave",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
                {subId:13,
                    subOpt:"Settings"}
            ]},
        {id:4,
           opt:"Loans & Advances",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
                {subId:13,
                    subOpt:"Settings"}
            ]},
        {id:5,
            opt:"WFH",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]},
        {id:6,
            opt:"Official Duty",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]},
        {id:7,
           opt:"Overtime",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]},
        {id:8,
            opt:"Promotions",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]},
        {id:9,
            opt:"Relaxation",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
                {subId:13,
                    subOpt:"Settings"}
            ]},
        {id:10,
            opt:"Transfer",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]
        },
        {id:11,
            opt:"Travel",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
                {subId:13,
                    subOpt:"Settings"}
            ]},
            {id:12,
            opt:"Requisition",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]},
            {id:13,
            opt:"Resignation",
            furtherOpt:[
                {subId:11,
                    subOpt:"Requests"},
                {subId:12,
                    subOpt:"Approvals"},
            ]},
             {id:14,
            opt:"Settings",
            furtherOpt:[
                {subId:11,
                    subOpt:"General"},
            ]}
    ]
         let assesment =[
        {id:1,
            opt:"Perfomance"},
        {id:2,
            opt:"Probations",
            furtherOpt:[
                {subId:11,
                    subOpt:"Probationers"},
                {subId:12,
                    subOpt:"Probation Evaluation"},
            ]
        }
    ]
         let recruitment =[
        {id:1,
            opt:"Dashboard"},
        {id:2,
            opt:"Job Posts"},
        {id:3,
            opt:"Jobs",
            furtherOpt:[
                {subId:11,
                    subOpt:"Applications"},
                {subId:12,
                    subOpt:"Applications Screening"}
            ]
        },
        {id:4,
            opt:"Interview"},
        {id:5,
            opt:"CV Bank"},
        {id:6,
            opt:"Settings",
            furtherOpt:[
                {subId:11,
                    subOpt:"Status"},
                {subId:12,
                    subOpt:"Types"}
            ]
        }
    ]
         let training =[
        {id:1,
            opt:"Settings",
            furtherOpt:[
                {subId:11,
                    subOpt:"Training Types"}
            ]
        }   
    ]
        let reports =[
        {id:1,
            opt:"All Reports",
        },  
         {id:2,
            opt:"Generate Reports",
            furtherOpt:[
                {subId:11,
                    subOpt:"Employee Reports"},
                {subId:12,
                    subOpt:"Employee Probation Reports"},
                {subId:13,
                    subOpt:"Leave Reports"},
                {subId:14,
                    subOpt:"T&D Reports"},
                {subId:15,
                    subOpt:"Travel Reports"},
                {subId:16,
                    subOpt:"Expense Reports"},
                {subId:17,
                    subOpt:"Loan & Advances Reports"},
                {subId:18,
                    subOpt:"Attendance Reports"},
                {subId:19,
                    subOpt:"Recruitment Reports"},
                {subId:20,
                    subOpt:"Payroll Reports"}

            ]
        }     
    ]
     let settings =[
        {id:1,
            opt:"General",
        },  
        {id:2,
            opt:"Access Controls",
        }, 
        {id:1,
            opt:"Machine",
        }, 
        {id:1,
            opt:"Integrations",
        }, 
         {id:2,
            opt:"Customization",
            furtherOpt:[
                {subId:11,
                    subOpt:"Custom Fields"},
                {subId:12,
                    subOpt:"Dashboard"
                }
            ]
        },
        {id:3,
            opt:"Templates",
            furtherOpt:[
                {subId:11,
                    subOpt:"Notification"}
            ]
        }      
    ]
    function CheckOption () {
        console.log(prop.option);
        if(prop.option == 'People'){
            setOpt(people);
             
        }
        else if(prop.option == 'Payroll'){
           setOpt(payroll);
        }
         else if(prop.option == 'Attendance'){
           setOpt(attendance);
        }
         else if(prop.option == 'Requests'){
           setOpt(requests);
        }
         else if(prop.option == 'Assesment'){
           setOpt(assesment);
        }
         else if(prop.option == 'Recruitment'){
           setOpt(recruitment);
        }
         else if(prop.option == 'Training'){
           setOpt(training);
        }
        else if(prop.option == 'Reports'){
           setOpt(reports);
        }
        else if(prop.option == 'Settings'){
           setOpt(settings);
        }
            //  prop.setText("");

    }  
    useEffect(() =>{
        CheckOption();
    },[prop.option])
 
       return(
        <>
        
     <div className="flex justify-center items-center">
               <img className="h-[50px] w-[50px]" src={mainLogo} alt="#" />
               </div>
<div className="mt-[30px] flex flex-col gap-1">
  {opt && opt.map((item) => (
    <div key={item.id} className="w-full">
      {/*SecondaryList items*/}
      <div
        className="flex h-[35px] w-full items-center justify-between rounded-lg px-2 hover:bg-purple-200"
        onClick={() => {
          if (item.furtherOpt) {
            setSubMenu(
              subMenu === item.id ? null : item.id
            );
          }
        }}
      >
        <div className="flex items-center gap-3">
          <img
            className="h-[20px] w-[20px]"
            src={mainLogo}
            alt="#"
          />

          <p className="text-[13px]">{item.opt}</p>
        </div>

        {item.furtherOpt && (
          <span>
            {subMenu === item.id ? "⌄" : "›"}
          </span>
        )}
      </div>

      {/*submenu */}
      {item.furtherOpt &&
        subMenu === item.id && (
          <div className="flex flex-col gap-1 pl-[30px]">
            {item.furtherOpt.map((subItem) => (
              <div
                key={subItem.subId}
                className="flex h-[35px] w-full items-center gap-2 rounded-lg px-2 hover:bg-purple-200"
              >
                <img
                  className="h-[20px] w-[20px]"
                  src={mainLogo}
                  alt=""
                />

                <p className="text-[13px]">
                  {subItem.subOpt}
                </p>
              </div>
            ))}
          </div>
        )}
    </div>
  ))}
</div>
        </>
       )
}
export default SecondarySideBar;
//  <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Profile</p>
//           </div>
//           {/* 2 */}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Hierarchy</p>
//           </div>
//             {/* 3 */}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Employee</p>
//           </div>
//             {/* 4 */}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Oraganization</p>
//           </div>
//             {/* 5*/}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Asset</p>
//           </div>
//             {/* 6 */}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Salary Revisions</p>
//           </div>
//             {/* 7 */}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Leave Encashment</p>
//           </div>
//             {/* 8 */}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Compliance</p>
//           </div>
//             {/* 9 */}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">End Of Employment</p>
//           </div>
//             {/*10*/}
//            <div className="flex gap-[20px] justify-start items-center hover:bg-purple-200 h-[35px] hover:border-1 hover:border-purple-200 hover:rounded-xl w-[100%]">
//           <img className="h-[20px] w-[20px]" src={mainLogo} alt="#" />
//           <p className="text-[15px]">Settings</p>
//           </div>