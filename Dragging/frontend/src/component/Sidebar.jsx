import React from 'react'
import { useDrop } from 'react-dnd'
import { useSelector, useDispatch } from 'react-redux'
import { moveSideBar } from '../features/Dragslice'
import Dragitem from './Dragitem'


const Sidebar = () => {


  const items = useSelector((state) => state.drag.items);

  const dispatch = useDispatch();

  const [, drop] = useDrop(() => ({
    accept: 'ITEM',
    drop: (item) => {
      if(item.from !== 'sidebar') {
        dispatch(moveSideBar(item));
      }
    },

  }))

  return (
    <div ref={drop} className="sidebar">
      <h1>Sidebar Items</h1>
      {items.map((item) => (

        <Dragitem key={item.id} item={item} from="sidebar" />

      ))}
    </div>
  )
}

export default Sidebar