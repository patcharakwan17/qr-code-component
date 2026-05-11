import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'

function App() {

  return (
    <>
      <section className="card">
        <div className="qrcode-img">
          <img src='/src/assets/image-qr-code.png' />
        </div>
        <div className='detail'>
          <h1>Improve your front-end skills by building projects</h1>
          <p>
            Scan the QR code to visit Frontend Mentor and take your coding skills to the next level
          </p>
        </div>
      </section>
    </>
  )
}

export default App
