'use client'

import React from 'react'
import {
  ComposableMap,
  Geographies,
  Geography
} from 'react-simple-maps'

// This TopoJSON contains the states of India
const geoUrl =
  'https://raw.githubusercontent.com/deldersveld/topojson/master/countries/india/india-states.json'

const Chart = () => (
  <div>
    <ComposableMap projection="geoMercator" width={800} height={1000}>
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies.map(geo => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              style={{
                default: { fill: "#ECEFF1", stroke: "#607D8B", strokeWidth: 0.75, outline: "none" },
                hover: { fill: "#CFD8DC", stroke: "#607D8B", strokeWidth: 1, outline: "none" },
                pressed: { fill: "#B0BEC5", stroke: "#263238", strokeWidth: 1, outline: "none" }
              }}
            />
          ))
        }
      </Geographies>
    </ComposableMap>
  </div>
)

export default Chart
