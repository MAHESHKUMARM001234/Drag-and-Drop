import React from 'react'
import { useDrop } from 'react-dnd'
import { useSelector, useDispatch } from 'react-redux'
import { moveDroparea } from '../features/Dragslice';

import Dragitem from './Dragitem'

const Maincontnet = () => {
  const sections = useSelector((state) => state.drag.sections);
  const dispatch = useDispatch();

  const [, drop] = useDrop(() => ({
    accept: 'ITEM',
    drop: (item) => {
      if(item.from !== 'main') {
        dispatch(moveDroparea(item));
      }
    },

  }))

  return (
    <div className='head'>
        <h1>Main Content</h1>
        <div className='maincontainer'>
        
        <div ref={drop} className='maincontent'>
          {sections.map((item) => (
            <Dragitem key={item.id} item={item} from="main" />
          ))}
        </div>
    </div>

    </div>
    
  )
}

export default Maincontnet