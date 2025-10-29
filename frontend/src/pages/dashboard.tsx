import '../App.css'
import { useState } from 'react'
import { Button } from '../components/UI/Button'
import { PlusIcon } from '../components/icons/PlusIcon'
import { ShareIcon } from '../components/icons/ShareIcon'
import { Card } from '../components/Card'
import { CreateComponentModal } from '../components/CreateComponentModal'
import { Sidebar } from '../components/Sidebar'
import { useContent } from '../hooks/useContents'

export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);

  const {contents,refresh} = useContent();

  return (

    <div>
      <div>
        <Sidebar />
      </div>
      <div className='p-4 ml-72 bg-slate-100 min-h-screen'>
        <CreateComponentModal open={modalOpen} onClose={() => {
          setModalOpen(false);
        }} />
        <div className=' flex justify-end gap-4'>
          <Button onClick={() => { setModalOpen(true) }} variant='primary' startIcon={<PlusIcon />} text='Add Content' size='lg' ></Button>
          <Button variant='secondary' text='Share Brain' size='lg' startIcon={<ShareIcon />} />
        </div>
        <div className='flex gap-4 flex-wrap mt-4'>
          {/* {JSON.stringify(contents)} */}

          { contents.map((content: any)=> <Card 
             key={content._id}
             type={content.type}
             link={content.link} 
             title={content.title} 
          /> )}      
        </div>
      </div>
    </div>

  )
}


