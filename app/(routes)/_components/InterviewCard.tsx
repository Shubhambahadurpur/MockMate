import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const InterviewCard = ({ data }: any) => {
    const timeConvert = (timestamp: any) => {
        const date = new Date(timestamp);
        return (date.getDate() + "/" +date.getMonth()+"/"+date.getFullYear()+ " " + date.getHours()+":" +date.getMinutes());
    }
    return (
        <div className='bg-violet-50 p-4 rounded-2xl'>
        <div className="flex justify-between">
            <div>
                <h1 className="text-xl font-bold">{data?.resumeUrl ? "Resume Interview" : data?.jobTitle}</h1>
                <p>{data?.resumeUrl ? "We generated questions from uploaded resume" : data?.JobDescription}</p>
            </div>
            <Link href={`/interview/${data?._id}`} >
                <ArrowRight className='h-10 w-10 mt-2 cursor-pointer' />
            </Link>
        </div>
        <p className='text-sm mt-2'>{timeConvert(data?._creationTime)}</p>
        </div>
    )
}

export default InterviewCard