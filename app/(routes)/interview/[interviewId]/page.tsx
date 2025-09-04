'use client'

import { api } from "@/convex/_generated/api"
import { useConvex } from "convex/react"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"

type InterviewQuestions = {
    question: string,
    answer: string
}

type InterviewData = {
    jobTilte: string | null,
    jobDescription: string | null,
    interviewQuestions: InterviewQuestions[],
    userId: string,
    _id: string
}

const StartInterview = () => {

    const { interviewId } = useParams()
    const convex = useConvex()
    const [interviewData, setInterviewData] = useState<InterviewData>()

    const getInterviewQuestions = async () => {
        const interviewQuestions = await convex.query(api.interviewFunction.getInterviewQuestions, { interviewId: String(interviewId) })
        if (interviewQuestions.length) {
            setInterviewData({
                jobTilte: interviewQuestions[0]?.jobTitle || null,
                jobDescription: interviewQuestions[0]?.jobTitle || null,
                interviewQuestions: interviewQuestions[0]?.interviewQuestions,
                userId: interviewQuestions[0]?.userId,
                _id: interviewQuestions[0]?._id
            })
        }
    }
    useEffect(() => {
        if (interviewId) {
            getInterviewQuestions()
        }
    }, [interviewId])

    return (
        <div className="flex flex-col items-center">
            <span className="mt-10">
                <h1 className="text-4xl font-bold">Interview Questions</h1>
            </span>
            <div className="h-[560px] w-5/6 rounded-md px-5 py-5 overflow-y-auto max-h-screen hide-scrollbar mt-5">
                {interviewData?.interviewQuestions.length && interviewData?.interviewQuestions?.map((qa, index) => (
                    <div key={index} className="rounded-3xl bg-gray-200 mt-2 shadow-2xl">
                        <div className="px-4 pt-5 text-2xl font-bold text-gray-900"><span className="mr-2 text-violet-800">{`Q. ${index+1}`}</span>{qa.question}</div>
                        <hr className="my-2 border-1 border-white w-full" />
                        <div className="text-xl px-4 py-2">
                            <span className="mr-2 text-violet-800 text-2xl">Ans.</span>
                            {qa.answer}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default StartInterview