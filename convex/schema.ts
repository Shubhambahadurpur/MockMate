import JobDescription from "@/app/(routes)/_components/JobDescription";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    userTable: defineTable({
        name: v.string(),
        imageUrl: v.string(),
        email: v.string()
    }),
    interviewTable: defineTable({
        interviewQuestions: v.any(),
        resumeUrl: v.optional(v.string()),
        userId: v.id('userTable'),
        status: v.string(),
        jobTitle: v.optional(v.string()),
        JobDescription: v.optional(v.string())
    })
})