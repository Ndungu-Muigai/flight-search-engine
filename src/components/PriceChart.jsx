import Skeleton from "./Skeleton"
import {LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer} from "recharts"

const PriceChart = ({ flights, loading }) => 
{
  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-6 h-80 border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-800">Price Trends</h3>
          <p className="text-xs text-slate-500">Flight prices overview</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-indigo-500 rounded-full"></span>
          <span className="text-xs text-slate-500">Price</span>
        </div>
      </div>

      {
        loading 
        ? 
          <Skeleton className="h-full w-full" />
        : 
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={flights}>
              <XAxis dataKey="id" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
              <Tooltip contentStyle={{backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '12px 16px'}} labelStyle={{ color: '#64748b', fontSize: 12, marginBottom: 4 }} itemStyle={{ color: '#4f46e5', fontWeight: 600, fontSize: 14 }} formatter={(value) => [`$${value}`, 'Price']}/>
              <Line type="monotone" dataKey="price" stroke="#4f46e5" strokeWidth={3} dot={{ fill: '#4f46e5', strokeWidth: 2, stroke: '#fff', r: 4 }} activeDot={{ r: 6, fill: '#4f46e5', stroke: '#fff', strokeWidth: 2 }}/>
            </LineChart>
          </ResponsiveContainer>
      }
    </div>
  )
}

export default PriceChart