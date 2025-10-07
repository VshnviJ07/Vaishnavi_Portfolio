import React from 'react'
import { Link } from "react-router-dom";


export default function PageNotFound() {
  return (
    <div style={{textAlign:'center'}}>
      <h1>Page Not Found</h1>
      <h2>404 Error</h2>
      <div>
      <Link to="/">Back to Home Page</Link>
      </div>
     
      <img style={{ width: "60%" }} src="/27105822.jpg" alt="Page Not Found" />

    </div>
  )
}
