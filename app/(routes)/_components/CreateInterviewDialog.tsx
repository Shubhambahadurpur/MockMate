'use client'
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileUploader } from "./FileUploader"
import JobDescription from "./JobDescription"
import { useEffect, useState } from "react"
import axios from 'axios'
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useSelector } from "react-redux"
import { RootState } from "@/app/store"
import { Loader2Icon } from "lucide-react"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"
import { useRouter } from "next/navigation"


const CreateInterviewDialog = () => {
    const [formData, setFormData] = useState<{ jobTitle: string; jobDescription: string; }>({ jobTitle: "", jobDescription: "" });
    const [files, setFiles] = useState<File>();
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const saveInterviewQuestions = useMutation(api.interviewFunction.saveInterviewQuestions)
    const user = useSelector((state: RootState) => state.userDetail)
    const router = useRouter();


    const handleInputChange = (field: string, value: string) => {
        setFormData((prev: any) => ({
            ...prev,
            [field]: value.trim()
        }))
    }

    const handleSubmit = async () => {
        if (!files) return
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append('file', files)
            const response = await axios.post('/api/generate-interview-questions', formData)
            if (response.data.status == 429) {
                toast.warning("Limit exceeded")
            }
            if (response.data) {
                if (!response.data.interviewResult) {
                    toast.error("Something went wrong. Please try again later.");
                    setIsLoading(false)
                    return;
                }
                const interviewId: any = await saveInterviewQuestions({
                    interviewQuestions: JSON.parse(response.data.interviewResult.content.parts[0].text),
                    resumeUrl: response.data.resumeUrl,
                    userId: user.userId,
                    status: 'draft'
                })
                router.push(`/interview/${interviewId}`)
            }
            setIsLoading(false)
        } catch (error: any) {
             if (error.status == 429) {
                toast.warning(error.response.data.error)
            }
            console.error(error?.message)
            setIsLoading(false)
        }
    }

    const handleJobDescriptionSubmit = async () => {
        if (!formData.jobTitle || !formData.jobDescription) return;
        setIsLoading(true)
        try {
            const response = await axios.post('/api/generate-interview-questions-from-description', { resume: null, jobTitle: formData.jobTitle, jobDescription: formData.jobDescription });
            
            if (response.data) {
                const interviewId: any = await saveInterviewQuestions({
                    interviewQuestions: JSON.parse(response.data.interviewResult.content.parts[0].text),
                    resumeUrl: "",
                    userId: user.userId,
                    status: 'draft',
                    jobTitle: formData.jobTitle,
                    JobDescription: formData.jobDescription
                })
                router.push(`/interview/${interviewId}`)
            }
            setIsLoading(false)
        } catch (error: any) {
            if (error.status == 429) {
                toast.warning(error.response.data.error)
            }
            console.error(error)
            setIsLoading(false)
        }
    }


    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="cursor-pointer"> + Create Interview</Button>
            </DialogTrigger>
            <DialogContent className="min-w-4xl bg-violet-50 mt-8">
                <DialogHeader>
                    <DialogTitle>Please submit the details.</DialogTitle>
                    <Tabs defaultValue="resume-upload" className="w-full">
                        <TabsList>
                            <TabsTrigger value="resume-upload" className="cursor-pointer">Resume Upload</TabsTrigger>
                            <TabsTrigger value="job-description" className="cursor-pointer">Job Description</TabsTrigger>
                        </TabsList>
                        <TabsContent value="resume-upload">
                            <FileUploader setFiles={(file: File) => setFiles(file)} />
                            <div className="flex justify-end gap-2 mt-2">
                                <Button className="bg-white text-black hover:bg-gray-200 cursor-pointer">Cancel</Button>
                                <Button className="cursor-pointer" onClick={handleSubmit} disabled={isLoading || !files} > {isLoading && <Loader2Icon className="animate-spin" />}Submit</Button>
                            </div>
                        </TabsContent>
                        <TabsContent value="job-description">
                            <JobDescription handleInputChange={handleInputChange} />
                            <div className="flex justify-end gap-2 mt-2">
                                <Button className="bg-white text-black hover:bg-gray-200 cursor-pointer">Cancel</Button>
                                <Button className="cursor-pointer" onClick={handleJobDescriptionSubmit} disabled={isLoading || !formData.jobTitle || !formData.jobDescription} > {isLoading && <Loader2Icon className="animate-spin" />}Submit</Button>
                            </div>
                        </TabsContent>
                    </Tabs>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}

export default CreateInterviewDialog