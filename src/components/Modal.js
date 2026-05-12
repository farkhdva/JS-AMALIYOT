import React from 'react'

export default function Modal({ setModal }) {
  return (
    <div className='modal_container'>
      <div className="modal">
        <div className="modal_header">
          <h2>Create New User</h2>
          <button onClick={() => setModal(false)}>❌</button>
        </div>
        <div className="modal_body">
          <form action="">
            <br />
            <input type="text" placeholder='Name' />
            <br />
            <input type="text" placeholder='Surname' />
            <br />
            <input type="text" placeholder='Email' />
            <br />
            <input type="text" placeholder='Password' />
            <br />
            <button className='button'>Add</button>
          </form>
        </div>
      </div>
    </div>
  )
}
