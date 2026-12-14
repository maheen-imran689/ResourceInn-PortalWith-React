import AntModel from "./AntModal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import {faPlayCircle,faPlus,faDownload} from "@fortawesome/free-solid-svg-icons";
import { CreateFormModals2 } from "./Modal.jsx";
export let BtnTextComponent = (props) =>{
    return(
        <>
        <div>
              <h2 className="font-bold">{props.hdng}</h2>
              <p className="text-[13px]">{props.para}</p>
            </div>
            <div className="flex flex-col gap-[15px]">
            {props.grade?
            <div className="flex gap-[10px]">
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>props.setOpenModalForAllBtn(true)}>
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                <AntModel setOpenModalForAllBtn={props.setOpenModalForAllBtn} openModalForAllBtn={props.openModalForAllBtn} info={true}></AntModel>
                <button className="rounded-lg w-auto text-white border border-1 border-[#5CB85C] bg-[#5CB85C] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>props.setOpenModalForAllBtn(true)}>
                  <FontAwesomeIcon icon={faPlus} />
                  Allocate Benefit To Grade
                </button>
                </div>
            :
            <div className="flex gap-[10px]">
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>props.setOpenModalForAllBtn(true)}>
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                <AntModel setOpenModalForAllBtn={props.setOpenModalForAllBtn} openModalForAllBtn={props.openModalForAllBtn} info={true}></AntModel>
                </div>
            }    
              
                </div>
        </>
    )
}
export let BtnTextBootstrapComponent = (props) =>{
 let [activeModalInBtnTxtComp,setActiveModalInBtnTxtComp] = useState(null);
    return(
        <>
        <div>
              <h2 className="font-bold">{props.hdng}</h2>
              <p className="text-[13px]">{props.para}</p>
            </div>
            <div className="flex flex-col gap-[15px]">
            {props.grade?
            <div className="flex gap-[10px]">
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>{props.setOpenModalForAllBtn(true);
                ( props.hdng == 'Grades'? setActiveModalInBtnTxtComp('Grades'):<></>);
                }}>
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                {activeModalInBtnTxtComp == 'Grades' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Name',field:'text',required:true,disbale:false},{lbl:'Levels',field:'checkbox',required:true,disbale:false},                
                ]} />
                      </>}
                <button className="rounded-lg w-auto text-white border border-1 border-[#5CB85C] bg-[#5CB85C] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>{props.setOpenModalForAllBtn(true);
                  ( props.hdng == 'Grades'? setActiveModalInBtnTxtComp('Grades2'):<></>);
                }
                }>
                  <FontAwesomeIcon icon={faPlus} />
                  Allocate Benefit To Grade
                </button>
                 {activeModalInBtnTxtComp == 'Grades2' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Grades',field:'select',required:true,disbale:false}                
                ]} />
                      </>}
                
                </div>
            :
            <div className="flex gap-[10px]">
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>{props.setOpenModalForAllBtn(true);
                (props.hdng == 'Locations'?setActiveModalInBtnTxtComp('Locations'):props.hdng == 'Areas'?setActiveModalInBtnTxtComp('Areas'):props.hdng == 'Branches'?setActiveModalInBtnTxtComp('Branches'):props.hdng == 'Departments'?setActiveModalInBtnTxtComp('Departments'):props.hdng == 'Designations'?setActiveModalInBtnTxtComp('Designations'):props.hdng == 'Job Titles'?setActiveModalInBtnTxtComp('Job Titles'):<></>)
                }}>
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                {activeModalInBtnTxtComp == 'Locations' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},{lbl:'Employee Prefix',field:'text',required:false,disbale:false},{lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false},{lbl:'Lattitude',field:'text',required:false,disbale:true},{lbl:'Longitude',field:'text',required:false,disbale:true}]} />
                      </>}
                  {activeModalInBtnTxtComp == 'Areas' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},{lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Location',field:'select',required:true,disbale:false},
                 {lbl:'Manager',field:'select',required:true,disbale:false},{lbl:'Lattitude',field:'text',required:false,disbale:true},{lbl:'Longitude',field:'text',required:false,disbale:true}]} />
                      </>}
                       {activeModalInBtnTxtComp == 'Branches' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},
                 {lbl:'Employee Prefix',field:'text',required:false,disbale:false},{lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Location',field:'select',required:true,disbale:false},
                 {lbl:'Area',field:'select',required:false,disbale:false},
                 {lbl:'Manager',field:'select',required:true,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false},{lbl:'Country',field:'select',required:true,disbale:false},
                 {lbl:'State',field:'select',required:true,disbale:false},
                 {lbl:'City',field:'select',required:true,disbale:false},
                 {lbl:'Lattitude',field:'text',required:false,disbale:false},
                 {lbl:'Country',field:'text',required:false,disbale:false},
                ]} />
                      </>}
                      {activeModalInBtnTxtComp == 'Departments' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},
                 {lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Limit Head Count',field:'checkbox',required:true,disbale:false},
                 {lbl:'Parent Department',field:'select',required:false,disbale:false},
                 {lbl:'Identifier',field:'select',required:false,disbale:false},{lbl:'HOD',field:'select',required:false,disbale:true},{lbl:'Description',field:'textArea',required:true,disbale:false},
                 
                ]} />
                      </>}
                      {activeModalInBtnTxtComp == 'Designations' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},
                 {lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false},
                ]} />
                      </>}
                       {activeModalInBtnTxtComp == 'Job Titles' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},
                 {lbl:'Limit Head Count',field:'checkbox',required:true,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false},
                ]} />
                      </>}
                        
                </div>
            }    
              
                </div>
        </>
    )
}
export let BtnTextBSComponentForAssetsPage =(props) =>{
 let [activeModalInBtnTxtComp,setActiveModalInBtnTxtComp] = useState(null);
    return(
        <>
        <div className="p-[16px]">
              <h2 className="font-bold text-[25px] text-[#616F77]">{props.hdng}</h2>
              <p className="text-[18px] text-[#9F9EAB]">{props.para}</p>
            </div>
            <div className="flex flex-col pe-4 gap-[15px]">
            {props.hdng == 'Asset allocations'?
            <div className="flex gap-[10px]">
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>{props.setOpenModalForAllBtn(true);
                setActiveModalInBtnTxtComp('AssetsAllocateBtn');
                }}>
                  <FontAwesomeIcon icon={faPlus} />
                  Allocate
                </button>
                {activeModalInBtnTxtComp == 'AssetsAllocateBtn' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Employee',field:'select',required:true,disbale:false},{lbl:'Asset Type',field:'select',required:true,disbale:false},{lbl:'Asset',field:'select',required:true,disbale:false},{lbl:'Allocation Date',field:'date',required:true,disbale:false},{lbl:'Allocation Date',field:'file',required:false,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false}         
                ]} />
                  </>}
                </div>
            :
            <div className="flex gap-[10px]">
                <button className="rounded-lg w-[90px] text-white border border-1 border-[#460BA5] bg-[#460BA5] h-[32px] text-[12px] p-[2px] font-bold flex gap-[10px] items-center justify-center cursor-pointer" onClick={() =>{props.setOpenModalForAllBtn(true);
                (props.hdng == 'Locations'?setActiveModalInBtnTxtComp('Locations'):props.hdng == 'Areas'?setActiveModalInBtnTxtComp('Areas'):props.hdng == 'Branches'?setActiveModalInBtnTxtComp('Branches'):props.hdng == 'Departments'?setActiveModalInBtnTxtComp('Departments'):props.hdng == 'Designations'?setActiveModalInBtnTxtComp('Designations'):props.hdng == 'Job Titles'?setActiveModalInBtnTxtComp('Job Titles'):props.hdng == 'Asset Types'?setActiveModalInBtnTxtComp('Asset Types'):props.hdng == 'Request Policy Planner'?setActiveModalInBtnTxtComp('Request Policy'):<></>)
                }}>
                  <FontAwesomeIcon icon={faPlus} />
                  Create
                </button>
                {activeModalInBtnTxtComp == 'Request Policy' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},{lbl:'Applicable From',field:'date',required:true,disbale:false},{lbl:'End Date',field:'date',required:false,disbale:false},{lbl:'All Employees',field:'checkbox',required:false,disbale:false},{lbl:'Travel Policy',field:'select',required:true,disbale:true}]} />
                      </>}
                {activeModalInBtnTxtComp == 'Asset Types' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},{lbl:'Active',field:'checkbox',required:false,disbale:false},{lbl:'Stock Asset',field:'checkbox',required:false,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false}]} />
                      </>}
                {activeModalInBtnTxtComp == 'Locations' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},{lbl:'Employee Prefix',field:'text',required:false,disbale:false},{lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false},{lbl:'Lattitude',field:'text',required:false,disbale:true},{lbl:'Longitude',field:'text',required:false,disbale:true}]} />
                      </>}
                  {activeModalInBtnTxtComp == 'Areas' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},{lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Location',field:'select',required:true,disbale:false},
                 {lbl:'Manager',field:'select',required:true,disbale:false},{lbl:'Lattitude',field:'text',required:false,disbale:true},{lbl:'Longitude',field:'text',required:false,disbale:true}]} />
                      </>}
              
                      {activeModalInBtnTxtComp == 'Designations' && <>
                 <CreateFormModals2 activeModalInBtnTxtComp={activeModalInBtnTxtComp} setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}  dataOfForm={[{lbl:'Name',field:'text',required:true,disbale:false},
                 {lbl:'Company',field:'select',required:true,disbale:false},{lbl:'Description',field:'textArea',required:false,disbale:false},
                ]} />
                      </>}
                </div>
            }    
              
                </div>
        </>
    )
}
