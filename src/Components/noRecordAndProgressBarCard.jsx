import RecordNotFound from "../assets/Images/RecordNotFound.svg";
import ProgressBars from "./progressBars";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
function Card(prop) {
  const data = [
  { month: "Nov 2025", leaves: 0, absents: 100, presents: 0 },
  { month: "Dec 2025", leaves: 0, absents: 100, presents: 0 },
  { month: "Jan 2026", leaves: 0, absents: 100, presents: 0 },
  { month: "Feb 2026", leaves: 0, absents: 100, presents: 0 },
  { month: "Mar 2026", leaves: 0, absents: 50, presents: 0 },
  { month: "Apr 2026", leaves: 0, absents: 100, presents: 0 },
  { month: "May 2026", leaves: 0, absents: 60, presents: 0 },
  { month: "Jun 2026", leaves: 0, absents: 100, presents: 0 },
  { month: "Jul 2026", leaves: 0, absents: 100, presents: 1 },
  { month: "Aug 2026", leaves: 0, absents: 99, presents: 0 },
  { month: "Sep 2026", leaves: 0, absents: 70, presents: 0 },
  { month: "Oct 2026", leaves: 0, absents: 100, presents: 0 },
];
  return (
    <>
      {!prop.progressBars && prop.NoRecord == true ? (
        <div className="shadow-lg border rounded-lg border-1 border-[#F0F0F0] h-[250px]">
          <div className="border border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
            <p className="font-bold">{prop.hdr}</p>
            <div>
              <div>Date</div>
            </div>
          </div>
          <div className="flex items-center justify-center h-full flex-col">
            <img className="h-[80px] w-[80px]" src={RecordNotFound} alt="#" />
            {/* <p>{prop.children}</p> */}
            <p className="mt-[4px]">No Record Found !</p>
          </div>
        </div>
      ) : prop.graph == false ? (
        <div className="shadow-lg border rounded-lg border-1 border-[#F0F0F0] h-auto">
          <div className="border border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
            <p className="font-bold">{prop.hdr}</p>
            <div>
              <div>Date</div>
            </div>
          </div>
          {/* <div className="flex justify-start mt-[15px] h-fullp-[18px]"> */}
          {prop.progressData.map((e) => {
            return (
              <>
                <ProgressBars
                  valueClr={e.progressValueClr}
                  progressWholeClr={e.progressWholeClr}
                  progressLeftSideData={e.progressLeftSideData}
                  progressRightSideData={e.progressRightSideData}
                />
              </>
            );
          })}
          {/* <ProgressBars valueClr={prop.progressValueClr} progressWholeClr={prop.progressWholeClr} progressLeftSideData={prop.progressLeftSideData} progressRightSideData={prop.progressRightSideData}/> */}
          {/* </div> */}
        </div>
      ) : (
        <div className="shadow-lg border rounded-lg border-1 border-[#F0F0F0] h-[350px]">
          <div className="border border-dashed border-t-0 border-l-0 border-r-0 border-[#E5E8EB] p-[10px] flex justify-between">
            <p className="font-bold">{prop.hdr}</p>
            <div>
              <div>Date</div>
            </div>
          </div>
          <div className="h-full">
            <ResponsiveContainer height="80%" width="100%">
               <AreaChart
          data={data}
          margin={{
            top: 15,
            right: 15,
            left: 0,
            bottom: 15,
          }}
        >

          {/* Gradient for Absents */}
          <defs>
            <linearGradient id="absentGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF5F3B" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#FF5F3B" stopOpacity={0.15} />
            </linearGradient>
          </defs>

          {/* Background grid */}
          <CartesianGrid
            strokeDasharray="2 4"
            vertical={false}
            stroke="#E5E7EB"
          />

          {/* Bottom months */}
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            angle={-45}
            textAnchor="end"
            height={65}
            tick={{ fontSize: 11, fill: "#8491A5" }}
          />

          {/* Left percentages */}
          <YAxis
            domain={[0,100]}
            ticks={[0, 20, 40, 60, 80, 100]}
            tickFormatter={(value) => `${value}%`}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#8491A5" }}
          />

          <Tooltip
            formatter={(value, name) => [`${value}%`, name]}
          />

          {/* Legend */}
          <Legend
            verticalAlign="top"
            align="center"
            iconType="circle"
            wrapperStyle={{ paddingBottom: "15px" }}
          />

          {/* Leaves */}
          <Area
            type="monotone"
            dataKey="leaves"
            name="Leaves"
            stroke="#FFA500"
            strokeWidth={2}
            fill="none"
            dot={{ r: 4, fill: "#FFA500", stroke: "#FFA500" }}
            activeDot={{ r: 6 }}
          />

          {/* Absents */}
          <Area
            type="monotone"
            dataKey="absents"
            name="Absents"
            stroke="#FF5F3B"
            strokeWidth={2}
            fill="url(#absentGradient)"
            dot={({ cx, cy }) => (
              <polygon
                points={`${cx},${cy - 4} ${cx + 4},${cy} ${cx},${cy + 4} ${cx - 4},${cy}`}
                fill="white"
                stroke="#FF5F3B"
                strokeWidth={1}
              />
            )}
            activeDot={{ r: 6 }}
          />

          {/* Presents */}
          <Area
            type="monotone"
            dataKey="presents"
            name="Presents"
            stroke="#00B65A"
            strokeWidth={2}
            fill="none"
            dot={({ cx, cy }) => (
              <rect
                x={cx - 4}
                y={cy - 4}
                width={8}
                height={8}
                fill="white"
                stroke="#00B65A"
                strokeWidth={1}
              />
            )}
            activeDot={{ r: 6 }}
          />

        </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
}
export default Card;
