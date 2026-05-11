import React from 'react'

const Copyright = () => {
  return (
    <footer className="bg-primary text-white py-2">
      <div className="container text-center">
        <div className="row">
          <div className="col">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} . All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Copyright