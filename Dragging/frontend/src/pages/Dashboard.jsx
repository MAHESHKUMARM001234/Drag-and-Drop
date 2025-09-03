import React from 'react'
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Sidebar from '../component/Sidebar';
import Maincontnet from '../component/Maincontnet';

const Dashboard = () => {
    return (
        <div className='dashboard'>
            <DndProvider backend={HTML5Backend}>
                <div className='dashboard-content'>
                    <Sidebar />
                    <Maincontnet />
                </div>
            </DndProvider>
        </div>
    )
}

export default Dashboard