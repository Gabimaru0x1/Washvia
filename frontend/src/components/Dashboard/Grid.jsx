import React from 'react'
import StatCards from './StatCards'
import RecentOrders from './RecentOrders'

const Grid = () => {
  return (
    <div className="px-4 grid gap-3 grid-cols-12">
        <StatCards />
        <RecentOrders />
    </div>
  )
}

export default Grid