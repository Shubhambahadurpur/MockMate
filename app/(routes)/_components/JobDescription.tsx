
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const JobDescription = ({ handleInputChange }: any) => {
    return (
        <div className="border rounded-2xl p-10">
            <div className="grid w-full items-center gap-3">
                <Label htmlFor="job-title">Job Title</Label>
                <Input type="text" id="job-title" placeholder="Ex. Full Stack Developer" className="w-full" onChange={(e) => handleInputChange('jobTitle', e.target.value)} />
            </div>
            <div className="grid w-full items-center gap-3 mt-4">
                <Label htmlFor="job-description">Job Description</Label>
                <Textarea id="job-description" placeholder="Enter or paste job description" className="h-50" onChange={(e) => handleInputChange('jobDescription', e.target.value)} />
            </div>
        </div>
    )
}

export default JobDescription