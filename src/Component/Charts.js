import React from 'react'
import BarChart from './chart/BarChart'
import DoughnutChart from './chart/DoughnutChart'
import PieChart from './chart/PieChart'
const charts = () => {
  return (
    <div className='grid grid-cols-2'>
<div>
  <BarChart/>
</div>
<div>
  <DoughnutChart/>
</div>
<div>
  <PieChart/>
</div>
    </div>
  )
}

export default charts