import { Button } from '@/components/ui/button'
import Image from 'next/image'
import CreateInterviewDialog from './CreateInterviewDialog'

const EmptyState = () => {
    return (
        <div className='flex flex-col justify-center items-center shadow-2xl mt-10 py-5 gap-4 rounded-2xl bg-gradient-to-br from-violet-400 to-pink-400'>
            <Image src={'/empty_interview.png'} alt='Empty interview image' height={100} width={100} />
            <p className='text-lg text-gray-700'>You do not have Interview created</p>
            <CreateInterviewDialog />
        </div>
    )
}

export default EmptyState