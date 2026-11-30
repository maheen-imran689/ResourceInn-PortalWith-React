import {ResponsiveContainer,AreaChart,Area,XAxis,YAxis,CartesianGrid,Tooltip} from "recharts";
const MonthWiseAbsents = () => {
  const data = [
    { month: "Nov 2025", percentage: 100 },
    { month: "Dec 2025", percentage: 100 },
    { month: "Jan 2026", percentage: 100 },
    { month: "Feb 2026", percentage: 100 },
    { month: "Mar 2026", percentage: 100 },
    { month: "Apr 2026", percentage: 100 },
    { month: "May 2026", percentage: 100 },
    { month: "Jun 2026", percentage: 100 },
    { month: "Jul 2026", percentage: 99 },
    { month: "Aug 2026", percentage: 99 },
    { month: "Sep 2026", percentage: 100 },
    { month: "Oct 2026", percentage: 100 },
  ];

  return (
    <div className="w-full bg-white rounded-xl border border-1 border-[#F0F0F0] mt-[25px] shadow-sm">
      <div className="p-4 border-b border-[#F0F0F0] border-dashed">
        <h2 className="font-semibold">
          Month Wise Absents
        </h2>
      </div>

      {/* Graph */}
      <div className="w-full h-[350px] p-3">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>
            {/* Background grid lines */}
            <CartesianGrid
              strokeDasharray="2 4"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[80, 100]}
              ticks={[80, 100]}
              tickFormatter={(value) => `${value}%`}
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value) => [`${value}%`, "Percentage"]}
            />
            <Area
              type="monotone"
              dataKey="percentage"
              stroke="#FF553C"
              strokeWidth={2}
              fill="#FF553C"
              fillOpacity={0.13}
              dot={{
                r: 4,
                fill: "#FFFFFF",
                stroke: "#FF553C",
                strokeWidth: 1,
              }}
              activeDot={{ r: 5 }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>
    </div>
  );
};

export default MonthWiseAbsents;
