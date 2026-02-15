import React, { useState } from 'react';
import { Chart } from "react-google-charts";

const SECTOR_COLORS = ["#e6194b", "#3cb44b", "#4363d8", "#f58231", "#911eb4", "#42d4f4"];

const PieChartPage = (props) => {

  const [title, setTitle] = useState('');
  const [totalValue, setTotalValue] = useState('');
  const [numSectors, setNumSectors] = useState(2);
  const [sectors, setSectors] = useState([
    { label: '', value: '' },
    { label: '', value: '' },
  ]);
  const [showSectors, setShowSectors] = useState(false);
  const [showChart, setShowChart] = useState(false);

  // When the user changes the number of sectors, rebuild the sectors array
  const handleNumSectorsChange = (e) => {
    const count = parseInt(e.target.value);
    setNumSectors(count);
    const newSectors = [];
    for (let i = 0; i < count; i++) {
      newSectors.push({ label: '', value: '' });
    }
    setSectors(newSectors);
    setShowSectors(false);
    setShowChart(false);
  };

  // Update a single sector's label or value when the user types
  const handleSectorChange = (index, field, newValue) => {
    const updated = [...sectors];
    updated[index][field] = newValue;
    setSectors(updated);
  };

  // Build the data array Google Charts needs.
  // All sector values come from user input except the last,
  // which is auto-calculated as: totalValue - sum of all others.
  const getChartData = () => {
    const data = [["Sector Name", "Value"]];
    let runningSum = 0;

    for (let i = 0; i < sectors.length - 1; i++) {
      const val = parseFloat(sectors[i].value) || 0;
      runningSum += val;
      data.push([sectors[i].label, val]);
    }

    // Last sector: value is whatever is left from the total
    const lastSector = sectors[sectors.length - 1];
    const lastValue = parseFloat(totalValue) - runningSum;
    data.push([lastSector.label, lastValue]);

    return data;
  };

  return (
    <div>
      <button onClick={props.onBack}>&larr; Back to Menu</button>
      <h2>Pie Chart Generator</h2>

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
        <label>Total Value:</label>
        <input
          type="number"
          placeholder="e.g. 100"
          onChange={(e) => setTotalValue(e.target.value)}
        />
      </div>
      <div className="input-group">
        <label>Number of Sectors (2–6):</label>
        <input
          type="number"
          min="2"
          max="6"
          value={numSectors}
          onChange={handleNumSectorsChange}
        />
      </div>

      <button onClick={() => setShowSectors(true)}>Next</button>


      {showSectors && (
        <>
          <h3>Enter Sector Details</h3>
          {sectors.map((sector, index) => {
            const isLast = index === sectors.length - 1;
            return (
              <div key={index} className="input-group" style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                <strong>Sector {index + 1} {isLast ? '(Auto-Calculated)' : ''}</strong>

                <label>Label:</label>
                <input
                  type="text"
                  placeholder="Sector name"
                  onChange={(e) => handleSectorChange(index, 'label', e.target.value)}
                />

                {/* Last sector has no value input — its value is calculated automatically */}
                {!isLast && (
                  <>
                    <label>Value:</label>
                    <input
                      type="number"
                      placeholder="Value"
                      onChange={(e) => handleSectorChange(index, 'value', e.target.value)}
                    />
                  </>
                )}
              </div>
            );
          })}

          <button onClick={() => setShowChart(true)}>Generate Chart</button>
        </>
      )}

      {/* Chart — shown once the user clicks Generate */}
      {showChart && (
        // Centred container; width is capped so the chart diameter stays 300–500px
        <div style={{ margin: '40px auto', width: '500px', textAlign: 'center' }}>

          {/* Title centred above the chart */}
          <h3 style={{ textAlign: 'center' }}>{title}</h3>

          <Chart
            chartType="PieChart"
            data={getChartData()}
            width="500px"   // diameter sits within 300–500px range
            height="500px"
            options={{
              // No built-in title — we render our own <h3> above so it's truly centred
              title: '',
              is3D: false,
              // Unique colour for each sector
              colors: SECTOR_COLORS.slice(0, numSectors),
              // Legend on the right with label text — colour box + label, no overlap
              legend: {
                position: 'right',
                alignment: 'center',
                textStyle: { fontSize: 13 },
              },
              chartArea: { width: '70%', height: '80%' },
            }}
          />
        </div>
      )}
    </div>
  );
};

export default PieChartPage;