import React from 'react'
import c from './sidebar.module.scss'
import { Icons } from '../../assets'

const Sidebar = () => {
  return (
    <div className={c.sidebar}>
      <div className={c.sidebar__head}>
        <img src={Icons.bars} alt="bars" className={c.bars}/>
        <div className={c.sidebar__search}> 
          <img src={Icons.search} alt="search" />
          <input 
            type="text"
            placeholder='Search'
          />
        </div>
      </div>
      <div className={c.sidebar__users}>
        <div className={c.user}>
          <div className={c.avatar}>
            <img src="https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" alt="avatar" />
          </div>
          <div className={c.info}>
            <h4>Daniel Sattarzhanov</h4>
            <p>
              Привет, как дела? 
              <span>21:46</span>
            </p>
          </div>
        </div>
        <div className={c.user}>
          <div className={c.avatar}>
            <img src="https://plus.unsplash.com/premium_photo-1683121366070-5ceb7e007a97?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D" alt="avatar" />
          </div>
          <div className={c.info}>
            <h4>Arlen</h4>
            <p>
              Нифигово! 
              <span>22:46</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar