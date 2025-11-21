import React from 'react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div>


        <Link to={'/login'}>Login</Link>
        <br />
        <Link to={'/signup'}>signup</Link>
    </div>
  )
}
