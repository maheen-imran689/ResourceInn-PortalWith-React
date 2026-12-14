import React from "react";

const leaveTypes = [
  {
    code: "LRT-00001",
    name: "Casual Leaves",
    accumulative: 8,
    carry: 0,
    balance: 8,
    availed: 0,
    pending: 0,
    available: 8,
    carry2: 0,
    quota: 0,
    lapsed: 0,
    available2: 8,
  },
  {
    code: "LRT-00002",
    name: "Sick Leaves",
    accumulative: 8,
    carry: 0,
    balance: 8,
    availed: 0,
    pending: 0,
    available: 8,
    carry2: 0,
    quota: 0,
    lapsed: 0,
    available2: 8,
  },
];

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function SectionTitle({ children }) {
  return (
    <div className="flex items-center gap-1 border-b border-gray-300 pb-1 text-[20px] font-bold text-gray-700">
      <span className="text-gray-500">▦</span>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-[40%_60%] items-center border-b border-gray-200 px-2 py-1.5">
      <span className="text-[14px] text-gray-600">{label}</span>
      <div>{children}</div>
    </div>
  );
}

function InputBox({ children = "" }) {
  return (
    <div className="min-h-[22px] w-full rounded-sm border border-gray-300 bg-gray-100 px-2 py-1 text-[15px] text-gray-600">
      {children}
    </div>
  );
}

function LeaveTypes() {
  const headers = [
    "Code",
    "Name",
    "Accumulative Count",
    "Carry Forward Balance",
    "Balance",
    "Availed",
    "Pending",
    "Available",
    "Carry Forward Balance",
    "Additional Quota",
    "Lapsed",
    "Available",
  ];

  return (
    <section className="mb-5">
      <SectionTitle>Leave Types</SectionTitle>

      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[1100px] border-collapse text-[15px] text-gray-600">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              {headers.map((header, index) => (
                <th key={index} className="px-2 py-2 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {leaveTypes.map((leave, index) => (
              <tr
                key={leave.code}
                className={`index % 2 === 0 ? "bg-gray-50" : "bg-white" hover:bg-[#F5F5F5] hover:shadow-lg`}
              >
                <td className="px-2 py-2">{leave.code}</td>
                <td className="px-2 py-2">{leave.name}</td>
                <td className="px-2 py-2">{leave.accumulative}</td>
                <td className="px-2 py-2">{leave.carry}</td>
                <td className="px-2 py-2">{leave.balance}</td>
                <td className="px-2 py-2">{leave.availed}</td>
                <td className="px-2 py-2">{leave.pending}</td>
                <td className="px-2 py-2">{leave.available}</td>
                <td className="px-2 py-2">{leave.carry2}</td>
                <td className="px-2 py-2">{leave.quota}</td>
                <td className="px-2 py-2">{leave.lapsed}</td>
                <td className="px-2 py-2">{leave.available2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function PolicyHeader({ title }) {
  return (
    <div className="border-l-5 border-[#666666] bg-gray-100 p-3 text-[15px] font-medium text-gray-600">
      <p className="hover:translate-x-4 cursor-pointer"> {title}</p> 
    </div>
  );
}

function AbsentPolicy() {
  return (
    <section className="mb-5">
      {/* <SectionTitle>Attendance Policies (General)</SectionTitle>

      <div className="mt-2">
        <PolicyHeader title="Absent Policy Details" />

        <div className="border border-gray-200">
          <PolicyHeader title="Policy" />

          <Field label="Name">
            <InputBox>Absent</InputBox>
          </Field>

          <Field label="Description:">
            <div className="h-10 rounded-sm border border-gray-300 bg-gray-100" />
          </Field>

          <div className="px-2 py-2">
            <div className="mb-2 text-[10px] font-semibold text-gray-600">
              ▦ Slabs
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-[9px] text-gray-600">
                <thead>
                  <tr className="border-y border-gray-200 text-left">
                    <th className="px-2 py-2">Description</th>
                    <th className="px-2 py-2">Min</th>
                    <th className="px-2 py-2">Max</th>
                    <th className="px-2 py-2">Deduction</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="bg-gray-50">
                    <td className="px-2 py-2">
                      If a person is absent for minimum of 1 days. Per Day Salary
                      (Deduction of Percentage 100 of Formula) Per Day Salary
                      will be deducted from salary after every 1 times.
                    </td>
                    <td className="px-2 py-2">1</td>
                    <td className="px-2 py-2"></td>
                    <td className="px-2 py-2">
                      Deduction of Percentage 100 of (Formula) Per Day Salary
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div> */}
      {/* </div> */}
    </section>
  );
}

function LateArrivalPolicy() {
  return (
    <section className="mb-5">
      {/* <SectionTitle>Attendance Policies (General)</SectionTitle> */}

      {/* <div className="mt-2 border border-gray-200">
        <PolicyHeader title="Absent Policy Details" />

        <div className="flex items-center justify-between border-b border-gray-200 px-2 py-1 text-[14px] text-gray-600">
          <span>Details</span>
        </div>

        <PolicyHeader title="Late Arrival Policy Details" />
        <PolicyHeader title="Policy" />
        <h5>Policy</h5>

        <Field label="Name">
          <InputBox>Late</InputBox>
        </Field>

        <Field label="Type">
          <div className="flex items-center gap-2 text-[14px] text-gray-500">
            <span>Monthly</span>
            <span className="relative inline-flex h-4 w-9 items-center rounded-full bg-purple-300">
              <span className="absolute right-0.5 h-3 w-3 rounded-full bg-white shadow" />
            </span>
            <span>Daily</span>
          </div>
        </Field>

        <Field label="Total Exemption in Minute(s)">
          <InputBox />
        </Field>

        <Field label="Description:">
          <div className="h-10 rounded-sm border border-gray-300 bg-gray-100" />
        </Field>

        <div className="px-2 py-2">
          <div className="mb-2 text-[14px] font-semibold text-gray-600">
            ▦ Slabs
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-[14px] text-gray-600">
              <thead>
                <tr className="border-y border-gray-200 text-left">
                  <th className="px-2 py-2">Description</th>
                  <th className="px-2 py-2">From Minutes</th>
                  <th className="px-2 py-2">To Minutes</th>
                  <th className="px-2 py-2">Min</th>
                  <th className="px-2 py-2">Max</th>
                  <th className="px-2 py-2">Repeat</th>
                  <th className="px-2 py-2">Deduction</th>
                </tr>
              </thead>

              <tbody>
                <tr className="bg-gray-50">
                  <td className="px-2 py-2">
                    If a person is late for minimum of 3 days for 18 minutes Per
                    Day Salary (Deduction of Percentage 100 of Formula) Per Day
                    Salary will be deducted from salary every 3 times.
                  </td>
                  <td className="px-2 py-2">18</td>
                  <td className="px-2 py-2"></td>
                  <td className="px-2 py-2">3</td>
                  <td className="px-2 py-2"></td>
                  <td className="px-2 py-2">Every 3</td>
                  <td className="px-2 py-2">
                    Deduction of Percentage 100 of (Formula) Per Day Salary
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div> */}
    </section>
  );
}

export default function AttendancePolicies() {
     const [formValues, setFormValues] = useState({});
      let [openNextModel,setOpenNextModel] = useState(false);
      const [showHiddenAbsentMenu,setShowHiddenAbsentMenu] = useState(false);
      const [isDaily, setIsDaily] = useState(false);
       const [showHiddenLateArrivalsMenu,setShowHiddenLateArrivalsMenu] = useState(false);
      const handleFieldChange = (lbl, value) => {
        setFormValues((prev) => ({
          ...prev,
          [lbl]: value,
        }));
      };
      const CloseModalhandle = () => {
        props.setActiveModalInBtnTxtComp(null);
        setFormValues({});
      };
      const handleSave = (e) => {
        e.preventDefault();
    
        console.log("Complete Form Data:", formValues);
    
        if (props.onSubmit) {
          props.onSubmit(formValues);
        }
    
        CloseModalhandle();
      };
  return (
    <div className="min-h-screen bg-white p-2 font-sans text-gray-700">
      {/* Default Time Slot */}
      <section className="mb-5">
        <SectionTitle>Default Time Slot</SectionTitle>

        <Field label="Time Slot">
          <select className="w-full rounded-sm border border-gray-300 bg-gray-100 px-2 py-2 text-[14px] text-gray-600">
            <option>Default Time Slot</option>
          </select>
        </Field>

        <Field label="Repeat">
          <div className="grid grid-cols-7 gap-1">
            {weekdays.map((day) => (
              <button
                key={day}
                className="rounded-sm border border-gray-300 bg-gray-100 px-1 py-1 text-[14px] text-gray-500 hover:bg-gray-200"
              >
                {day}
              </button>
            ))}
          </div>
        </Field>
      </section>

      {/* Leave Types */}
      <LeaveTypes />

      {/* Absent Policy */}
      <AbsentPolicy />

      {/* Late Arrival Policy */}
      <LateArrivalPolicy />
    </div>
  );
}
