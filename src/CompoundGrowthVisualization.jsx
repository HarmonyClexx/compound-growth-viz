import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CompoundGrowthVisualization = () => {
  const [initialValue, setInitialValue] = useState(100);
  const [growthRate, setGrowthRate] = useState(0.03);
  const [days, setDays] = useState(365);
  const [showLogScale, setShowLogScale] = useState(false);

  const data = useMemo(() => {
    const points = [];
    const step = Math.max(1, Math.floor(days / 100)); // Show max 100 points for performance
    
    for (let day = 0; day <= days; day += step) {
      const value = initialValue * Math.pow(1 + growthRate, day);
      points.push({
        day,
        value,
        formattedValue: value.toLocaleString('en-ZA', { 
          style: 'currency', 
          currency: 'ZAR',
          minimumFractionDigits: 0,
          maximumFractionDigits: 2
        })
      });
    }
    
    return points;
  }, [initialValue, growthRate, days]);

  const finalValue = initialValue * parseFloat(Math.pow(1 + growthRate, days)).toFixed(2);
  const growthMultiple = finalValue / initialValue;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold">Day {label}</p>
          <p className="text-blue-600">
            Value: {payload[0].payload.formattedValue}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Compound Growth Visualization
        </h1>
        <p className="text-lg text-gray-600">
          Formula: {initialValue} × (1 + {(growthRate * 100).toFixed(1)}%)<sup>{days}</sup>
        </p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <label htmlFor="initialValue" className="font-medium text-gray-700">
            Initial Value (R)
          </label>
          <input
            id="initialValue"
            type="number"
            min="1"
            max="1000000"
            value={initialValue}
            onChange={(e) => setInitialValue(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="flex flex-col gap-1">
          <label htmlFor="growthRate" className="font-medium text-gray-700">
            Daily Growth Rate (%)
          </label>
          <input
            id="growthRate"
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={(growthRate * 100).toFixed(1)}
            onChange={(e) => setGrowthRate((parseFloat(e.target.value)) / 100)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="flex flex-col gap-1">
          <label htmlFor="days" className="font-medium text-gray-700">
            Time Period (Days)
          </label>
          <input
            id="days"
            type="number"
            min="1"
            max="1000"
            value={days}
            onChange={(e) => setDays(parseInt(e.target.value))}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="flex flex-col justify-end">
          <button
            onClick={() => setShowLogScale(!showLogScale)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              showLogScale 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {showLogScale ? 'Linear Scale' : 'Log Scale'}
          </button>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-gray-700 mb-1">Starting Value</h3>
          <p className="text-2xl font-bold text-green-600">
            {initialValue.toLocaleString('en-ZA', { 
              style: 'currency', 
              currency: 'ZAR',
              minimumFractionDigits: 0,
              maximumFractionDigits: 0
            })}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-gray-700 mb-1">Final Value (Day {days})</h3>
          <p className="text-2xl font-bold text-blue-600">
            {finalValue.toLocaleString('en-ZA', { 
              style: 'currency', 
              currency: 'ZAR',
              minimumFractionDigits: 0,
              maximumFractionDigits: 2
            })}
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold text-gray-700 mb-1">Growth Multiple</h3>
          <p className="text-2xl font-bold text-purple-600">
            {growthMultiple.toLocaleString('en-ZA', { 
              minimumFractionDigits: 0,
              maximumFractionDigits: 0
            })}×
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 60, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="day" 
              stroke="#666"
              label={{ value: 'Days', position: 'insideBottom', offset: -10 }}
            />
            <YAxis 
              stroke="#666"
              scale={showLogScale ? 'log' : 'linear'}
              domain={showLogScale ? ['auto', 'auto'] : [0, 'dataMax']}
              tickFormatter={(value) => {
                if (value >= 1000000) return `$${(value/1000000).toFixed(2)}M`;
                if (value >= 1000) return `$${(value/1000).toFixed(2)}K`;
                return `$${value.toFixed(2)}`;
              }}
              label={{ value: 'Value (R)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#2563eb" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#2563eb' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Explanation */}
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">
          Understanding Exponential Growth
        </h3>
        <div className="space-y-3 text-gray-700">
          <p>
            This visualization shows the power of compound growth at 3% per day. 
            Notice how the growth starts slowly but then accelerates dramatically - this is the essence of exponential growth.
          </p>
          <p>
            <strong>Key Insights:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>The first 100 days show relatively modest growth</li>
            <li>Around day 150-200, the curve begins to steepen significantly</li>
            <li>The final months show explosive growth due to compounding</li>
            <li>Use the log scale toggle to better see the early growth phases</li>
          </ul>
          <p className="text-sm text-gray-600 mt-4">
            <em>Note: This is a mathematical demonstration. Real-world investments don't typically sustain 3% daily returns due to market volatility and other factors.</em>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompoundGrowthVisualization;