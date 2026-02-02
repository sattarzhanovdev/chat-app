import React from 'react'
import c from './chat.module.scss'
import { Icons } from '../../assets'

const Chat = () => {
  const online = true
  return (
    <div className={c.chat__container}>
      <div className={c.user}>
        <div className={c.avatar}>
          {online ? <div className={c.isOnline}></div> : null}
          <img src="https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" alt="avatar" />
        </div>
        <div className={c.info}>
          <h4>Daniel Sattarzhov NIGGA</h4>
          <p>Online</p>
        </div>
      </div>
      
      <div className={c.chat}>
        <div className={c.message} id={c.sender}>
          <div className={c.avatar}>
            <img src="https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" alt="avatar" />
          </div>
          <div className={c.text}>
            <p>приветик, конфетик!</p>
            <span>21:46</span>
          </div>
        </div>
        <div className={c.message} id={c.receiver}>
          <div className={c.avatar}>
            <img src="https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" alt="avatar" />
          </div>
          <div className={c.text}>
            <p>приветик, конфетик!</p>
            <span>21:46</span>
          </div>
        </div>
      </div>

      <form>
        <div>
          <input 
            type="text" 
            placeholder='Type your message'
          />
        </div>
        <button>
          <img src={Icons.send} alt="send" />
        </button>
      </form>
    </div>
  )
}

export default Chat