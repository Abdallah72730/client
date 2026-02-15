
import React, { useState } from 'react';
import { Chart } from "react-google-charts";


const BAR_COLORS = ["#e6194b", "#3cb44b", "#4363d8", "#f58231", "#911eb4", "#42d4f4"];
const MAX_VALUE = 400;

const BarChartPage = (props) => {
  const [title, setTitle] = useState('');
  const [yLabel, setYLabel] = useState('');
  const [numBars, setNumBars] = useState(2);
  const [gridInterval, setGridInterval] = useState(50);
  const [bars, setBars] = useState([
    { label: '', value: '' },
    { label: '', value: '' },
  ]);
  const [showBars, setShowBars] = useState(false);
  const [showChart, setShowChart] = useState(false);

  // When the user changes the number of bars, rebuild the bars array
  const handleNumBarsChange = (e) => {
    const count = parseInt(e.target.value);
    setNumBars(count);
    const newBars = [];
    for (let i = 0; i < count; i++) {
      newBars.push({ label: '', value: '' });
    }
    setBars(newBars);
    setShowBars(false);
    setShowChart(false);
  };

  // Update a bar's label or value when the user types; block values above MAX_VALUE
  const handleBarChange = (index, field, newValue) => {
    if (field === 'value' && parseFloat(newValue) > MAX_VALUE) {
      alert(`Error: Maximum allowed value is ${MAX_VALUE}`);
      return;
    }
    const updated = [...bars];
    updated[index][field] = newValue;
    setBars(updated);
  };

  // Build tick marks for the Y-axis based on the user's chosen interval
  const getGridlineTicks = () => {
    const ticks = [];
    for (let i = 0; i <= MAX_VALUE + parseInt(gridInterval); i += parseInt(gridInterval)) {
      ticks.push({ v: i });
    }
    return ticks;
  };

  // Build the data array Google Charts needs.
  // Includes a style role (bar colour) and annotation role (value label on top of bar).
  const getChartData = () => {
    const data = [["Label", "Value", { role: "style" }, { role: "annotation" }]];
    for (let i = 0; i < bars.length; i++) {
      const val = parseFloat(bars[i].value) || 0;
      data.push([
        bars[i].label,
        val,
        BAR_COLORS[i],   // unique colour for each bar
        String(val),     // value shown near the top of the bar
      ]);
    }
    return data;
  };

  return (
    <div>
      <button onClick={props.onBack}>&larr; Back to Menu</button>
      <h2>Bar Chart Generator</h2>

      {/* Chart Settings */}
      <div className="input-group">
        <label>Chart Title:</label>
        <input
          type="text"
          placeholder="Enter chart title"
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="input-group">
        <label>Y-Axis Label:</label>
        <input
          type="text"
          placeholder="Enter y-axis label"
          onChange={(e) => setYLabel(e.target.value)}
        />
      </div>
      <div className="input-group">
        <label>Number of Bars (2–6):</label>
        <input
          type="number"
          min="2"
          max="6"
          value={numBars}
          onChange={handleNumBarsChange}
        />
      </div>
      <div className="input-group">
        <label>Gridline Interval (10–100):</label>
        <input
          type="number"
          min="10"
          max="100"
          value={gridInterval}
          onChange={(e) => setGridInterval(e.target.value)}
        />
      </div>

      <button onClick={() => setShowBars(true)}>Next</button>

      {/* Bar Inputs — only shown after the user clicks Next */}
      {showBars && (
        <>
          <h3>Enter Bar Details (Max Value: {MAX_VALUE})</h3>
          {bars.map((bar, index) => (
            <div key={index} className="input-group" style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
              <strong>Bar {index + 1}</strong>

              <label>Label:</label>
              <input
                type="text"
                placeholder="Bar label"
                onChange={(e) => handleBarChange(index, 'label', e.target.value)}
              />

              <label>Value (max {MAX_VALUE}):</label>
              <input
                type="number"
                min="0"
                max={MAX_VALUE}
                placeholder="Value"
                onChange={(e) => handleBarChange(index, 'value', e.target.value)}
              />
            </div>
          ))}

          <button onClick={() => setShowChart(true)}>Generate Chart</button>
        </>
      )}

      {/* Chart — shown once the user clicks Generate */}
      {showChart && (
        // ~100px margin on each side, title centred above
        <div style={{ margin: '40px 100px' }}>

          {/* Title centred at the top of the chart */}
          <h3 style={{ textAlign: 'center' }}>{title}</h3>

          <Chart
            chartType="ColumnChart"
            width="100%"
            height="500px"
            data={getChartData()}
            options={{
              title: '',         // we use our own <h3> title above
              legend: { position: 'none' },
              bar: { groupWidth: '50%' }, // keeps bars evenly spaced across x-axis
              vAxis: {
                title: yLabel,
                titleTextStyle: { italic: false },
                ticks: getGridlineTicks(),
                viewWindow: { min: 0, max: MAX_VALUE + parseInt(gridInterval) },
                // Gridline values displayed on the right side of the chart
                textPosition: 'out',
              },
              hAxis: {
                // Bar labels displayed below each bar
                textPosition: 'out',
              },
              annotations: {
                // Value displayed near the top of each bar
                alwaysOutside: false,
                textStyle: { fontSize: 13, bold: true },
              },
              chartArea: {
                // Leaves room for y-axis label so it never overlaps the chart
                left: 80,
                right: 40,
                top: 20,
                bottom: 60,
                width: '100%',
              },
            }}
          />
        </div>
      )}
    </div>
  );
};

export default BarChartPage;