import { Table , Progress } from 'antd';
import mainLogo from "../assets/Images/mainLogo.png"
import { useState } from 'react';
const employees = [
  {
    id: 1,
    name: "Saud Ahmed",
    employeeId: "RI-00001",
    designation: "Marketing Officer",
    branch: "Headquater",
    department: "Marketing",
    joiningDate: "January 1, 2020",
    initials: "SA",
    status: "inActive",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'88'
  },
  {
    id: 2,
    name: "Ayesha Abraham",
    employeeId: "RI-00002",
    designation: "Manager HR & Admin",
    branch: "Headquater",
    department: "HR/Admin",
    joiningDate: "January 1, 2020",
    initials: "AA",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'20'
  },
  {
    id: 3,
    name: "Ahsan Michael",
    employeeId: "RI-00003",
    designation: "Finance Officer",
    branch: "Headquater",
    department: "Finance",
    joiningDate: "January 1, 2020",
    initials: "AM",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'2'
  },
  {
    id: 4,
    name: "Fatima Dep",
    employeeId: "RI-00004",
    designation: "Finance Manager",
    branch: "Headquater",
    department: "Finance",
    joiningDate: "January 1, 2020",
    initials: "FD",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'5'
  },
  {
    id: 5,
    name: "Ahad Dover",
    employeeId: "RI-00005",
    designation: "Marketing Manager",
    branch: "Headquater",
    department: "Marketing",
    joiningDate: "January 1, 2020",
    initials: "AD",
    status: "inActive",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'60'
  },
  {
    id: 6,
    name: "Noor Hashmi",
    employeeId: "RI-00006",
    designation: "Finance Officer",
    branch: "Headquater",
    department: "Finance",
    joiningDate: "January 1, 2020",
    initials: "NH",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'50'
  },
  {
    id: 7,
    name: "Laiba Mir",
    employeeId: "RI-00007",
    designation: "CEO",
    branch: "Headquater",
    department: "Management",
    joiningDate: "January 1, 2020",
    initials: "LM",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'40'
  },
  {
    id: 8,
    name: "Rose Tylor",
    employeeId: "RI-00008",
    designation: "Support Executive",
    branch: "Headquater",
    department: "Support",
    joiningDate: "January 1, 2020",
    initials: "RT",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'10'
  },
  {
    id: 9,
    name: "Hira Disai",
    employeeId: "RI-00009",
    designation: "Marketing Executive",
    branch: "Headquater",
    department: "Marketing",
    joiningDate: "January 1, 2020",
    initials: "HD",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'45'
  },
  {
    id: 10,
    name: "Ehsan Joe",
    employeeId: "RI-00010",
    designation: "Support Officer",
    branch: "Headquater",
    department: "Support",
    joiningDate: "January 1, 2020",
    initials: "EJ",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'35'
  },
  {
    id: 11,
    name: "Janifer",
    employeeId: "RI-00011",
    designation: "HR Executive",
    branch: "Headquater",
    department: "HR/Admin",
    joiningDate: "January 1, 2020",
    initials: "J",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'15'
  },
  {
    id: 12,
    name: "Admin Default",
    employeeId: "RI-00012",
    designation: "Manager HR & Admin",
    branch: "Headquater",
    department: "Admin",
    joiningDate: "September 17, 2021",
    initials: "AD",
    status: "Active",
    location:'Lahore',
    grade:'N/A',
    profileCompletion:'25'
  },
];
const companyInfo = [
  {
    id: 1,
    code:'CMP-00001',
    companyName: "ResourceInn",
    shortName:'RI',
    employeeId: "RI-00001",
    designation: "Marketing Officer",
    branch: "Headquater",
    department: "Marketing",
    joiningDate: "January 1, 2020",
    initials: "SA",
    status: "inActive",
    location:'Lahore',
    grade:'N/A',
    manager:'',
    profileCompletion:'88'
  },
];
const departments = [
  {
    id: 1,
    deptId: "DPT-00001",
    department: "Support",
    company:'ResourceInn',
    headCount:'2',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 2,
    deptId: "DPT-00002",
    department: "Management",
    company:'ResourceInn',
    headCount:'11',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 3,
    deptId: "DPT-00003",
    department: "HR/Admin",
    company:'ResourceInn',
    headCount:'12',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 4,
    deptId: "DPT-00004",
    department: "IT",
    company:'ResourceInn',
    headCount:'8',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 5,
    deptId: "DPT-00005",
    department: "Finance",
    company:'ResourceInn',
    headCount:'10',
    parentDept:'',
    hod:'',
    identifier:'Finance'
  },
  {
    id: 6,
    deptId: "DPT-00006",
    department: "Marketing",
    company:'ResourceInn',
    headCount:'6',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 7,
    deptId: "DPT-00007",
    department: "Purchasing",
    company:'ResourceInn',
    headCount:'5',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 8,
    deptId: "DPT-00008",
    department: "Research & Development",
    company:'ResourceInn',
    headCount:'2',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 9,
    deptId: "DPT-00009",
    department: "Production",
    company:'ResourceInn',
    headCount:'4',
    parentDept:'',
    hod:'',
    identifier:''
  },
  {
    id: 10,
    deptId: "DPT-00010",
    department: "Admmin",
    company:'ResourceInn',
    headCount:'14',
    parentDept:'',
    hod:'',
    identifier:''
  },
  
];
const grades = [
  {
    code:'GRD-00001',
    name:'N/A',
    company:'ResourceInn'
  }
]
const designations = [
  {
    id: 1,
    designationId: "DSN-00001",
    designation: "Executive",
    company:'ResourceInn',
    headCount:'2',
    description:''
  },
  {
    id: 2,
    designationId: "DSN-00002",
    designation: "CEO",
    company:'ResourceInn',
    headCount:'11',
    description:''
  },
  {
    id: 3,
    designationId: "DSN-00003",
    designation: "Head",
    company:'ResourceInn',
    headCount:'12',
    description:''
  },
  {
    id: 4,
    designationId: "DSN-00004",
    designation: "Manager",
    company:'ResourceInn',
    headCount:'8',
    description:''
  },
  
];
const jobTitles = [
  {
    id: 1,
    jobTitleId: "JTL-00022",
    jobTitles: "Marketing Executive",
    company:'ResourceInn',
    headCount:'2',
  },
  {
    id: 2,
    jobTitleId: "JTL-00000",
    jobTitles: "HR Executive",
    company:'ResourceInn',
    headCount:'1',
  },
  {
    id: 3,
    jobTitleId: "JTL-00011",
    jobTitles: "Support Officer",
    company:'ResourceInn',
    headCount:'1',
  },
  {
    id: 4,
    jobTitleId: "JTL-00012",
    jobTitles: "Support Executive",
    company:'ResourceInn',
    headCount:'1',
  },
  {
    id: 5,
    jobTitleId: "JTL-00006",
    jobTitles: "CEO",
    company:'ResourceInn',
    headCount:'1',
  },
  {
    id: 6,
    jobTitleId: "JTL-00008",
    jobTitles: "Marketing Manager",
    company:'ResourceInn',
    headCount:'3',
  },
  {
    id: 7,
    jobTitleId: "JTL-00007",
    jobTitles: "Finance Manager",
    company:'ResourceInn',
    headCount:'18',
  },
  {
    id: 8,
    jobTitleId: "JTL-00009",
    jobTitles: "Finance Officer",
    company:'ResourceInn',
    headCount:'8',
  },
  {
    id: 9,
    jobTitleId: "JTL-00003",
    jobTitles: "Marketing Officer",
    company:'ResourceInn',
    headCount:'1',
  },
  {
    id:10,
    jobTitleId: "JTL-00002",
    jobTitles: "IT Executive",
    company:'ResourceInn',
    headCount:'2',
  },
   {
    id:11,
    jobTitleId: "JTL-00005",
    jobTitles: "Manager HR & Admin",
    company:'ResourceInn',
    headCount:'3',
  }
  
];

let stylesFn = () =>{
    return {
        track:{backgroundColor:'#337AB7'}
    }
}
export let DataTable = (props) =>{

    const columns = [
  {
    title: 'Employee Code',
    dataIndex: 'employeeId',
    render:(value,record) =>{
       return (
     <div className='flex items-center flex-col md:flex-row justify-between'>
       <div className='h-[40px] text-white w-[40px] rounded-[50%] flex items-center relative justify-center bg-[#5CB85C]'>{record.initials}
        <div className={`h-[10px] text-white w-[10px] rounded-[50%] absolute ${record.status === "Active"?"bg-[#00C950]":"bg-[#FB2C36]"} right-0 bottom-0`}></div>
        </div> 
        <p>{value}</p>
        </div>
       )
    },
    sorter:(a,b) => a.employeeId.length-b.employeeId.length
  },
  {
    title: 'Name',
    dataIndex: 'name',
    sorter:(a,b) => a.name.length-b.name.length
  },
  {
    title: 'Location',
    dataIndex: 'location',
    sorter:(a,b) => a.location.length-b.location.length
  },
   {
    title: 'Branch',
    dataIndex: 'branch',
    sorter:(a,b) => a.branch.length-b.branch.length
   },
   {
    title: 'Department',
    dataIndex: 'department',
    sorter:(a,b) => a.department.length-b.department.length
   },
    {
    title: 'Job Title',
    dataIndex: 'designation',
    sorter:(a,b) => a.designation.length-b.designation.length
   },
   {
    title: 'Joining Date',
    dataIndex: 'joiningDate',
    sorter:(a,b) => a.joiningDate.length-b.joiningDate.length,
   },
    {
    title: 'Grade',
    dataIndex: 'grade',
   },
    {
    title: 'Profile Completion',
    dataIndex: 'profileCompletion',
    render:(value) =>{
        return <Progress  percent={value} styles={stylesFn} />
    }
   }
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000)
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={employees} className='mt-[15px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}
export let DataTableForCompany = (props) =>{

    const columns = [
  {
    title: 'Code',
    dataIndex: 'employeeId',
    sorter:(a,b) => a.employeeId.length-b.employeeId.length
  },
  {
    title: 'Name',
    dataIndex: 'companyName',
    sorter:(a,b) => a.name.length-b.name.length
  },
  {
    title: 'Short Name',
    dataIndex: 'shortName',
    sorter:(a,b) => a.shortName.length-b.shortName.length
  },
   
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000)
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={companyInfo} className='mt-[5px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}
export let DataTableForLocations = (props) =>{

    const columns = [
  {
    title: 'Code',
    dataIndex: 'employeeId',
    sorter:(a,b) => a.employeeId.length-b.employeeId.length
  },
  {
    title: 'Name',
    dataIndex: 'location',
    sorter:(a,b) => a.location.length-b.location.length
  },
  {
    title: 'Company',
    dataIndex: 'companyName',
    sorter:(a,b) => a.companyName.length-b.companyName.length
  },
   
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000)
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={companyInfo} className='mt-[5px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}
export let DataTableForBranches = (props) =>{

    const columns = [
  {
    title: 'Code',
    dataIndex: 'employeeId',
    sorter:(a,b) => a.employeeId.length-b.employeeId.length
  },
  {
    title: 'Name',
    dataIndex: 'location',
    sorter:(a,b) => a.location.length-b.location.length
  },
  {
    title: 'Company',
    dataIndex: 'companyName',
    sorter:(a,b) => a.companyName.length-b.companyName.length
  },
  {
    title: 'Manager',
    dataIndex: 'manager',
    sorter:(a,b) => a.manager.length-b.manager.length
  },
  {
    title: 'Location',
    dataIndex: 'location',
    sorter:(a,b) => a.location.length-b.location.length
  },
   
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000)
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={companyInfo} className='mt-[5px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}
export let DataTableForDepartments = (props) =>{

    const columns = [
  {
    title: 'Code',
    dataIndex: 'deptId',
    sorter:(a,b) => a.deptId.length-b.deptId.length
  },
  {
    title: 'Name',
    dataIndex: 'department',
    sorter:(a,b) => a.department.length-b.department.length
  },
  {
    title: 'Company',
    dataIndex: 'company',
  },
  {
    title: 'Parent Department',
    dataIndex: 'headCount',
  },
  {
    title: 'HOD',
    dataIndex: 'hod',
  },
   {
    title: 'Identifier',
    dataIndex: 'identifier',
  },
   {
    title: 'Current Head Count',
    dataIndex: 'headCount',
  }
   
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000)
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={departments} className='mt-[5px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}
export let DataTableForGrades = (props) =>{

    const columns = [
  {
    title: 'Code',
    dataIndex: 'code',
    sorter:(a,b) => a.code.length-b.code.length
  },
  {
    title: 'Name',
    dataIndex: 'name',
    sorter:(a,b) => a.name.length-b.name.length
  },
  {
    title: 'Company',
    dataIndex: 'company',
  },
 
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000)
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={grades} className='mt-[5px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}
export let DataTableForDesignations = (props) =>{

    const columns = [
  {
    title: 'Code',
    dataIndex: 'designationId',
    sorter:(a,b) => a.designationId.length-b.designationId.length
  },
  {
    title: 'Name',
    dataIndex: 'designation',
    sorter:(a,b) => a.designation.length-b.designation.length
  },
  {
    title: 'Company',
    dataIndex: 'company',
  },
  {
    title: 'Current Head Count',
    dataIndex: 'headCount',
  },
  {
    title: 'Description',
    dataIndex: 'description',
  }
 
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000)
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={designations} className='mt-[5px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}
export let DataTableForJobTitles = (props) =>{

    const columns = [
  {
    title: 'Code',
    dataIndex: 'jobTitleId',
    sorter:(a,b) => a.jobTitleId.length-b.jobTitleId.length
  },
  {
    title: 'Name',
    dataIndex: 'jobTitles',
    sorter:(a,b) => a.jobTitles.length-b.jobTitles.length
  },
  {
    title: 'Current Head Count',
    dataIndex: 'headCount',
  },
 
];
let [isLoading,setIsLoading] = useState(true);
setTimeout(()=>{
   setIsLoading(false);
},5000);
    return(
        <>
      <Table columns={columns} pagination={{
      pageSize:props.noOfRecordsforPage,pageSizeOptions:[10,20,40,80,100], showTotal: (total,range) =>
      `${range[0]}-${range[1]} of ${total} items`
      }} dataSource={jobTitles} className='mt-[5px]' 
      loading={{
    spinning: isLoading,
    indicator: (
      <img
        src={mainLogo}
        className="animate-pulse"
        alt="Loading..."
        style={{
          height:'80px',
          width:'80px'
        }}
      />
    )
    
  }}
      />;
        </>
    )
}


// export default DataTable;
// const companyInfo = [
//   {
//     id: 1,
//     code:'CMP-00001',
//     companyName: "ResourceInn",
//     shortName:'RI',
//     employeeId: "RI-00001",
//     designation: "Marketing Officer",
//     branch: "Headquater",
//     department: "Marketing",
//     joiningDate: "January 1, 2020",
//     initials: "SA",
//     status: "inActive",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'88'
//   },
//   {
//     id: 2,
//     name: "Ayesha Abraham",
//     employeeId: "RI-00002",
//     designation: "Manager HR & Admin",
//     branch: "Headquater",
//     department: "HR/Admin",
//     joiningDate: "January 1, 2020",
//     initials: "AA",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'20'
//   },
//   {
//     id: 3,
//     name: "Ahsan Michael",
//     employeeId: "RI-00003",
//     designation: "Finance Officer",
//     branch: "Headquater",
//     department: "Finance",
//     joiningDate: "January 1, 2020",
//     initials: "AM",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'2'
//   },
//   {
//     id: 4,
//     name: "Fatima Dep",
//     employeeId: "RI-00004",
//     designation: "Finance Manager",
//     branch: "Headquater",
//     department: "Finance",
//     joiningDate: "January 1, 2020",
//     initials: "FD",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'5'
//   },
//   {
//     id: 5,
//     name: "Ahad Dover",
//     employeeId: "RI-00005",
//     designation: "Marketing Manager",
//     branch: "Headquater",
//     department: "Marketing",
//     joiningDate: "January 1, 2020",
//     initials: "AD",
//     status: "inActive",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'60'
//   },
//   {
//     id: 6,
//     name: "Noor Hashmi",
//     employeeId: "RI-00006",
//     designation: "Finance Officer",
//     branch: "Headquater",
//     department: "Finance",
//     joiningDate: "January 1, 2020",
//     initials: "NH",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'50'
//   },
//   {
//     id: 7,
//     name: "Laiba Mir",
//     employeeId: "RI-00007",
//     designation: "CEO",
//     branch: "Headquater",
//     department: "Management",
//     joiningDate: "January 1, 2020",
//     initials: "LM",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'40'
//   },
//   {
//     id: 8,
//     name: "Rose Tylor",
//     employeeId: "RI-00008",
//     designation: "Support Executive",
//     branch: "Headquater",
//     department: "Support",
//     joiningDate: "January 1, 2020",
//     initials: "RT",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'10'
//   },
//   {
//     id: 9,
//     name: "Hira Disai",
//     employeeId: "RI-00009",
//     designation: "Marketing Executive",
//     branch: "Headquater",
//     department: "Marketing",
//     joiningDate: "January 1, 2020",
//     initials: "HD",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'45'
//   },
//   {
//     id: 10,
//     name: "Ehsan Joe",
//     employeeId: "RI-00010",
//     designation: "Support Officer",
//     branch: "Headquater",
//     department: "Support",
//     joiningDate: "January 1, 2020",
//     initials: "EJ",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'35'
//   },
//   {
//     id: 11,
//     name: "Janifer",
//     employeeId: "RI-00011",
//     designation: "HR Executive",
//     branch: "Headquater",
//     department: "HR/Admin",
//     joiningDate: "January 1, 2020",
//     initials: "J",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'15'
//   },
//   {
//     id: 12,
//     name: "Admin Default",
//     employeeId: "RI-00012",
//     designation: "Manager HR & Admin",
//     branch: "Headquater",
//     department: "Admin",
//     joiningDate: "September 17, 2021",
//     initials: "AD",
//     status: "Active",
//     location:'Lahore',
//     grade:'N/A',
//     profileCompletion:'25'
//   },
// ];

