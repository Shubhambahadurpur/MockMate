'use client'
import { RootState } from '@/app/store'
import { Button } from '@/components/ui/button'

import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import EmptyState from '../_components/EmptyState'
import CreateInterviewDialog from '../_components/CreateInterviewDialog'
import { api } from '@/convex/_generated/api'
import { useConvex } from 'convex/react'
import InterviewCard from '../_components/InterviewCard'
import { LoaderOne } from '@/components/ui/loader'


const DashBoard = () => {
    const user = useSelector((state: RootState) => state.userDetail)
    const [interview, setInterview] = useState<any>([])
    const convex = useConvex();
    const [loading, setLoading] = useState(true)

    const allInterviews = async () => {
        setLoading(true)
        try {
            const interviews = await convex.query(api.interviewFunction.getAllInterviewQuestions)
            setInterview(interviews);
        } catch (error: any) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        allInterviews()
    }, [])

    if (loading){
        return (
            <div className='flex justify-center items-center h-screen'><LoaderOne height={10} width={10} /></div>
        )
    }


    return (
        <div className='py-20 px-50'>
            <div>
                <h1 className='font-bold text-xl text-gray-600'>My DashBoard</h1>
                <div className='flex justify-between'>
                    <h1 className='font-bold text-3xl'>Welcome, {user.name}</h1>
                    <CreateInterviewDialog />
                </div>
                {interview.length === 0 ? <EmptyState /> : (
                    <div className='grid grid-cols-3 gap-2 mt-10 p-5 rounded-2xl bg-gradient-to-br from-violet-400 to-pink-400'>
                        {interview.map((data: any) => (
                            <InterviewCard key={data?._id} data={data} />
                        ))}
                    </div>
                )

                }
            </div>
        </div>
    )
}

export default DashBoard