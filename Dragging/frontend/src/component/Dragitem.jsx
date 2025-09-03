import React from 'react'
import { useDrag } from 'react-dnd'

const Dragitem = ({item, from}) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'ITEM',
    item: { ...item, from },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  return (
    <div ref={drag} style={{ opacity: isDragging ? 0.5 : 1 }} className='mainitem'>
      {item.name}
    </div>
  )
}

export default Dragitem