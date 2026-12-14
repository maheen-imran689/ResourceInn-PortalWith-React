import { Table, Progress } from "antd";
import mainLogo from "../assets/Images/mainLogo.png";
import "../App.css";
import { Input, DatePicker, Checkbox, Collapse } from "antd";
import { PolicyPlannerViewModal, PolicyCreateModal , ViewEmployementModal} from "./Modal";
import { AbsentPolicyEditModal , AbsentPolicyViewModal } from "./AttendancePolicyModals";
import { MoreOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import { Dropdown, Modal } from "antd";

export const employees = [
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "88",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "20",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "2",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "5",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "60",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "50",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "40",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "10",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "45",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "35",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "15",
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
    location: "Lahore",
    grade: "N/A",
    profileCompletion: "25",
  },
];
const companyInfo = [
  {
    id: 1,
    code: "CMP-00001",
    companyName: "ResourceInn",
    shortName: "RI",
    employeeId: "RI-00001",
    designation: "Marketing Officer",
    branch: "Headquater",
    department: "Marketing",
    joiningDate: "January 1, 2020",
    initials: "SA",
    status: "inActive",
    location: "Lahore",
    grade: "N/A",
    manager: "",
    profileCompletion: "88",
  },
];
const departments = [
  {
    id: 1,
    deptId: "DPT-00001",
    department: "Support",
    company: "ResourceInn",
    headCount: "2",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 2,
    deptId: "DPT-00002",
    department: "Management",
    company: "ResourceInn",
    headCount: "11",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 3,
    deptId: "DPT-00003",
    department: "HR/Admin",
    company: "ResourceInn",
    headCount: "12",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 4,
    deptId: "DPT-00004",
    department: "IT",
    company: "ResourceInn",
    headCount: "8",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 5,
    deptId: "DPT-00005",
    department: "Finance",
    company: "ResourceInn",
    headCount: "10",
    parentDept: "",
    hod: "",
    identifier: "Finance",
  },
  {
    id: 6,
    deptId: "DPT-00006",
    department: "Marketing",
    company: "ResourceInn",
    headCount: "6",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 7,
    deptId: "DPT-00007",
    department: "Purchasing",
    company: "ResourceInn",
    headCount: "5",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 8,
    deptId: "DPT-00008",
    department: "Research & Development",
    company: "ResourceInn",
    headCount: "2",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 9,
    deptId: "DPT-00009",
    department: "Production",
    company: "ResourceInn",
    headCount: "4",
    parentDept: "",
    hod: "",
    identifier: "",
  },
  {
    id: 10,
    deptId: "DPT-00010",
    department: "Admmin",
    company: "ResourceInn",
    headCount: "14",
    parentDept: "",
    hod: "",
    identifier: "",
  },
];
const grades = [
  {
    code: "GRD-00001",
    name: "N/A",
    company: "ResourceInn",
  },
];
const designations = [
  {
    id: 1,
    designationId: "DSN-00001",
    designation: "Executive",
    company: "ResourceInn",
    headCount: "2",
    description: "",
  },
  {
    id: 2,
    designationId: "DSN-00002",
    designation: "CEO",
    company: "ResourceInn",
    headCount: "11",
    description: "",
  },
  {
    id: 3,
    designationId: "DSN-00003",
    designation: "Head",
    company: "ResourceInn",
    headCount: "12",
    description: "",
  },
  {
    id: 4,
    designationId: "DSN-00004",
    designation: "Manager",
    company: "ResourceInn",
    headCount: "8",
    description: "",
  },
];
const jobTitles = [
  {
    id: 1,
    jobTitleId: "JTL-00022",
    jobTitles: "Marketing Executive",
    company: "ResourceInn",
    headCount: "2",
  },
  {
    id: 2,
    jobTitleId: "JTL-00000",
    jobTitles: "HR Executive",
    company: "ResourceInn",
    headCount: "1",
  },
  {
    id: 3,
    jobTitleId: "JTL-00011",
    jobTitles: "Support Officer",
    company: "ResourceInn",
    headCount: "1",
  },
  {
    id: 4,
    jobTitleId: "JTL-00012",
    jobTitles: "Support Executive",
    company: "ResourceInn",
    headCount: "1",
  },
  {
    id: 5,
    jobTitleId: "JTL-00006",
    jobTitles: "CEO",
    company: "ResourceInn",
    headCount: "1",
  },
  {
    id: 6,
    jobTitleId: "JTL-00008",
    jobTitles: "Marketing Manager",
    company: "ResourceInn",
    headCount: "3",
  },
  {
    id: 7,
    jobTitleId: "JTL-00007",
    jobTitles: "Finance Manager",
    company: "ResourceInn",
    headCount: "18",
  },
  {
    id: 8,
    jobTitleId: "JTL-00009",
    jobTitles: "Finance Officer",
    company: "ResourceInn",
    headCount: "8",
  },
  {
    id: 9,
    jobTitleId: "JTL-00003",
    jobTitles: "Marketing Officer",
    company: "ResourceInn",
    headCount: "1",
  },
  {
    id: 10,
    jobTitleId: "JTL-00002",
    jobTitles: "IT Executive",
    company: "ResourceInn",
    headCount: "2",
  },
  {
    id: 11,
    jobTitleId: "JTL-00005",
    jobTitles: "Manager HR & Admin",
    company: "ResourceInn",
    headCount: "3",
  },
];
const attendancePolicyPlanner = [
  {
    id: 1,
    policyId: "PPR-00022",
    name: "General",
    ApplicableFrom: "Thu ,1 Sep 2022",
  },
];
const absentPolicy = [
  {
    id: 1,
    name: "Absent",
    createdAt: "October 19,2022",
  },
];
let stylesFn = () => {
  return {
    track: { backgroundColor: "#337AB7" },
  };
};
export let DataTable = (props) => {
  const columns = [
    {
      title: "Employee Code",
      dataIndex: "employeeId",
      render: (value, record) => {
        return (
          <div className="flex items-center flex-col md:flex-row justify-between">
            <div className="h-[40px] text-white w-[40px] rounded-[50%] flex items-center relative justify-center bg-[#5CB85C]">
              {record.initials}
              <div
                className={`h-[10px] text-white w-[10px] rounded-[50%] absolute ${record.status === "Active" ? "bg-[#00C950]" : "bg-[#FB2C36]"} right-0 bottom-0`}
              ></div>
            </div>
            <p>{value}</p>
          </div>
        );
      },
      sorter: (a, b) => a.employeeId.length - b.employeeId.length,
    },
    {
      title: "Name",
      dataIndex: "name",
      sorter: (a, b) => a.name.length - b.name.length,
    },
    {
      title: "Location",
      dataIndex: "location",
      sorter: (a, b) => a.location.length - b.location.length,
    },
    {
      title: "Branch",
      dataIndex: "branch",
      sorter: (a, b) => a.branch.length - b.branch.length,
    },
    {
      title: "Department",
      dataIndex: "department",
      sorter: (a, b) => a.department.length - b.department.length,
    },
    {
      title: "Job Title",
      dataIndex: "designation",
      sorter: (a, b) => a.designation.length - b.designation.length,
    },
    {
      title: "Joining Date",
      dataIndex: "joiningDate",
      sorter: (a, b) => a.joiningDate.length - b.joiningDate.length,
    },
    {
      title: "Grade",
      dataIndex: "grade",
    },
    {
      title: "Profile Completion",
      dataIndex: "profileCompletion",
      render: (value) => {
        return <Progress percent={value} styles={stylesFn} />;
      },
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={employees}
        className="mt-[15px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForCompany = (props) => {
  const columns = [
    {
      title: "Code",
      dataIndex: "employeeId",
      sorter: (a, b) => a.employeeId.length - b.employeeId.length,
    },
    {
      title: "Name",
      dataIndex: "companyName",
      sorter: (a, b) => a.name.length - b.name.length,
    },
    {
      title: "Short Name",
      dataIndex: "shortName",
      sorter: (a, b) => a.shortName.length - b.shortName.length,
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={companyInfo}
        className="mt-[5px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForLocations = (props) => {
  const columns = [
    {
      title: "Code",
      dataIndex: "employeeId",
      sorter: (a, b) => a.employeeId.length - b.employeeId.length,
    },
    {
      title: "Name",
      dataIndex: "location",
      sorter: (a, b) => a.location.length - b.location.length,
    },
    {
      title: "Company",
      dataIndex: "companyName",
      sorter: (a, b) => a.companyName.length - b.companyName.length,
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={companyInfo}
        className="mt-[5px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForBranches = (props) => {
  const columns = [
    {
      title: "Code",
      dataIndex: "employeeId",
      sorter: (a, b) => a.employeeId.length - b.employeeId.length,
    },
    {
      title: "Name",
      dataIndex: "location",
      sorter: (a, b) => a.location.length - b.location.length,
    },
    {
      title: "Company",
      dataIndex: "companyName",
      sorter: (a, b) => a.companyName.length - b.companyName.length,
    },
    {
      title: "Manager",
      dataIndex: "manager",
      sorter: (a, b) => a.manager.length - b.manager.length,
    },
    {
      title: "Location",
      dataIndex: "location",
      sorter: (a, b) => a.location.length - b.location.length,
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={companyInfo}
        className="mt-[5px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForDepartments = (props) => {
  const columns = [
    {
      title: "Code",
      dataIndex: "deptId",
      sorter: (a, b) => a.deptId.length - b.deptId.length,
    },
    {
      title: "Name",
      dataIndex: "department",
      sorter: (a, b) => a.department.length - b.department.length,
    },
    {
      title: "Company",
      dataIndex: "company",
    },
    {
      title: "Parent Department",
      dataIndex: "headCount",
    },
    {
      title: "HOD",
      dataIndex: "hod",
    },
    {
      title: "Identifier",
      dataIndex: "identifier",
    },
    {
      title: "Current Head Count",
      dataIndex: "headCount",
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={departments}
        className="mt-[5px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForGrades = (props) => {
  const columns = [
    {
      title: "Code",
      dataIndex: "code",
      sorter: (a, b) => a.code.length - b.code.length,
    },
    {
      title: "Name",
      dataIndex: "name",
      sorter: (a, b) => a.name.length - b.name.length,
    },
    {
      title: "Company",
      dataIndex: "company",
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={grades}
        className="mt-[5px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForDesignations = (props) => {
  const columns = [
    {
      title: "Code",
      dataIndex: "designationId",
      sorter: (a, b) => a.designationId.length - b.designationId.length,
    },
    {
      title: "Name",
      dataIndex: "designation",
      sorter: (a, b) => a.designation.length - b.designation.length,
    },
    {
      title: "Company",
      dataIndex: "company",
    },
    {
      title: "Current Head Count",
      dataIndex: "headCount",
    },
    {
      title: "Description",
      dataIndex: "description",
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={designations}
        className="mt-[5px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForJobTitles = (props) => {
  const columns = [
    {
      title: "Code",
      dataIndex: "jobTitleId",
      sorter: (a, b) => a.jobTitleId.length - b.jobTitleId.length,
    },
    {
      title: "Name",
      dataIndex: "jobTitles",
      sorter: (a, b) => a.jobTitles.length - b.jobTitles.length,
    },
    {
      title: "Current Head Count",
      dataIndex: "headCount",
    },
  ];
  let [isLoading, setIsLoading] = useState(true);
  setTimeout(() => {
    setIsLoading(false);
  }, 5000);
  return (
    <>
      <Table
        columns={columns}
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        dataSource={jobTitles}
        className="mt-[5px]"
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
      ;
    </>
  );
};
export let DataTableForAttendancePlanner = (props) => {
  const [tableData, setTableData] = useState(attendancePolicyPlanner);
  const [isLoading, setIsLoading] = useState(true);
  const [showPolicyPlannerModal, setShowPolicyPlannerModal] = useState(false);
  const [showViewEmpModal, setShowViewEmpModal] = useState(false);

  let [activeModalInBtnTxtComp, setActiveModalInBtnTxtComp] = useState(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  const handleView = () => {
    setShowPolicyPlannerModal(true);
  };
  const handleCopy = () => {
    setActiveModalInBtnTxtComp('CopyBtn');
  };
  const handleViewEmployementModel = () =>{
    setShowViewEmpModal(true);
  }
  // delete Particular Record / data
  const handleDelete = (record) => {
    Modal.confirm({
      title: "Are you sure you want to delete this record?",
      content: `You are going to delete ${record.name}.`,
      okText: "Yes, Delete",
      cancelText: "Cancel",
      okButtonProps: {
      danger: true,
      },
      onOk: () => {
        setTableData((prevData) =>
          prevData.filter((item) => item.policyId !== record.policyId),
        );
      },
    });
  };

  const columns = [
    {
      title: "Code",
      dataIndex: "policyId",
      key: "policyId",
      sorter: (a, b) => a.policyId.length - b.policyId.length,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.length - b.name.length,
    },
    {
      title: "Applicable From",
      dataIndex: "ApplicableFrom",
      key: "ApplicableFrom",
      sorter: (a, b) => a.ApplicableFrom.length - b.ApplicableFrom.length,
    },
    {
      title: "",
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Dropdown
          trigger={["click"]}
          menu={{
            items: [
              {
                key: "view",
                label: "View",
              },
              {
                key: "delete",
                label: "Delete",
                danger: true,
              },
              {
                key: "copy",
                label: "Copy",
              },
              {
                key: "viewEmployements",
                label: "View Employements",

              },
            ],
            onClick: ({ key }) => {
              if (key === "view") {
                handleView();
              }
              else if (key === "copy") {
                handleCopy();
              }
              else if (key === "delete") {
                handleDelete(record);
              }
              else if(key === 'viewEmployements'){
                 handleViewEmployementModel();
              }
            },
          }}
        >
          <MoreOutlined className="text-[20px] text-black cursor-pointer" />
        </Dropdown>
      ),
    },
  ];
  return (
    <>
    {showViewEmpModal && <ViewEmployementModal setShowViewEmpModal = {setShowViewEmpModal}/>}
    {activeModalInBtnTxtComp !== null && <PolicyCreateModal  
     activeModalInBtnTxtComp={activeModalInBtnTxtComp}          
     setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}
                        dataOfForm={[
                          {
                            lbl: "Name",
                            field: "text",
                            required: true,
                            disbale: false,
                          },
                          {
                            lbl: "Applicable From",
                            field: "date",
                            required: true,
                            disbale: false,
                          },
                          {
                            lbl: "End Date",
                            field: "date",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "All Employees",
                            field: "checkbox",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Absent Policy",
                            field: "select",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Missing Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "Late Arrival Policy",
                            field: "select",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Early Left Policy",
                            field: "select",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Short Duration Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "Relaxation Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "Leave Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },{
                            lbl: "Overtime Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "CPL Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          
                        ]}/>}
      <PolicyPlannerViewModal
        setShowPolicyPlannerModal={setShowPolicyPlannerModal}
        showPolicyPlannerModal={showPolicyPlannerModal}
        dataOfForm={[
          {
            lbl: "Name",
            field: "text",
            required: false,
            disable: true,
          },
          {
            lbl: "Applicable Form",
            field: "date",
            required: false,
            disable: true,
          },
          {
            lbl: "End Date",
            field: "date",
            required: false,
            disable: true,
          },
          {
            lbl: "All Employees",
            field: "checkbox",
            required: false,
            disable: true,
          },
        ]}
      />
      <Table
        columns={columns}
        dataSource={tableData}
        rowKey="policyId"
        className="mt-[5px]"
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
    </>
  );
};
export let DataTableForAbsentPolicy = (props) => {
  const [tableData, setTableData] = useState(absentPolicy);
  const [isLoading, setIsLoading] = useState(true);
  const [showPolicyPlannerModal, setShowPolicyPlannerModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  let [activeModalInBtnTxtComp, setActiveModalInBtnTxtComp] = useState(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
  const handleView = () => {
    setShowViewModal(true);
  };
  const handleEdit = () => {
    setShowEditModal(true);
  };
  const handleDelete = (record) => {
    Modal.confirm({
      title: "Are you sure you want to delete this record?",
      content: `You are going to delete ${record.name}.`,
      okText: "Yes, Delete",
      cancelText: "Cancel",
      okButtonProps: {
      danger: true,
      },
      onOk: () => {
        setTableData((prevData) =>
          prevData.filter((item) => item.policyId !== record.policyId),
        );
      },
    });
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.length - b.name.length,
    },
    {
      title: "Created at",
      dataIndex: "createdAt",
      key: "createdAt",
      sorter: (a, b) => a.createdAt.length - b.createdAt.length,
    },
    {
      title: "",
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Dropdown
          trigger={["click"]}
          menu={{
            items: [
              {
                key: "edit",
                label: "Edit",
              },
              {
                key: "view",
                label: "View",
              },
              {
                key: "delete",
                label: "Delete",
                danger: true,
              },
              
            ],
            onClick: ({ key }) => {
              if (key === "view") {
                handleView();
              }
              else if (key === "edit") {
                handleEdit();
              }
              else if (key === "delete") {
                handleDelete(record);
              }
            },
          }}
        >
          <MoreOutlined className="text-[20px] text-black cursor-pointer" />
        </Dropdown>
      ),
    },
  ];
  return (
    <>
    {showEditModal && <AbsentPolicyEditModal
  show={showEditModal}
  onHide={() => setShowEditModal(false)}
  onSave={(data) => console.log(data)}
/>} 
 {showViewModal && <AbsentPolicyViewModal
  show={showViewModal}
  onHide={() => setShowViewModal(false)}
  onSave={(data) => console.log(data)}
/>} 
    {/* {showEditModal && <AbsentPolicyEditModal
     activeModalInBtnTxtComp={activeModalInBtnTxtComp}
     setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}
     onSubmit={(data) => {
     console.log(data);
  }}
/>} */}
    {/* {activeModalInBtnTxtComp !== null && <PolicyCreateModal  
     activeModalInBtnTxtComp={activeModalInBtnTxtComp}          
     setActiveModalInBtnTxtComp={setActiveModalInBtnTxtComp}
                        dataOfForm={[
                          {
                            lbl: "Name",
                            field: "text",
                            required: true,
                            disbale: false,
                          },
                          {
                            lbl: "Applicable From",
                            field: "date",
                            required: true,
                            disbale: false,
                          },
                          {
                            lbl: "End Date",
                            field: "date",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "All Employees",
                            field: "checkbox",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Absent Policy",
                            field: "select",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Missing Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "Late Arrival Policy",
                            field: "select",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Early Left Policy",
                            field: "select",
                            required: false,
                            disbale: false,
                          },
                          {
                            lbl: "Short Duration Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "Relaxation Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "Leave Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },{
                            lbl: "Overtime Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          {
                            lbl: "CPL Policy",
                            field: "select",
                            required: false,
                            disbale: true,
                          },
                          
                        ]}/>} */}
      {/* <PolicyPlannerViewModal
        setShowPolicyPlannerModal={setShowPolicyPlannerModal}
        showPolicyPlannerModal={showPolicyPlannerModal}
        dataOfForm={[
          {
            lbl: "Name",
            field: "text",
            required: false,
            disable: true,
          },
          {
            lbl: "Applicable Form",
            field: "date",
            required: false,
            disable: true,
          },
          {
            lbl: "End Date",
            field: "date",
            required: false,
            disable: true,
          },
          {
            lbl: "All Employees",
            field: "checkbox",
            required: false,
            disable: true,
          },
        ]}
      /> */}
      <Table
        columns={columns}
        dataSource={tableData}
        rowKey="policyId"
        className="mt-[5px]"
        pagination={{
          pageSize: props.noOfRecordsforPage,
          pageSizeOptions: [10, 20, 40, 80, 100],
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} items`,
        }}
        loading={{
          spinning: isLoading,
          indicator: (
            <img
              src={mainLogo}
              className="animate-pulse"
              alt="Loading..."
              style={{
                height: "80px",
                width: "80px",
              }}
            />
          ),
        }}
      />
    </>
  );
};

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
