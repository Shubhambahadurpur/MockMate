import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const saveInterviewQuestions = mutation(({
    args: {
        interviewQuestions: v.any(),
        resumeUrl: v.optional(v.string()),
        userId: v.id('userTable'),
        status: v.string(),
        jobTitle: v.optional(v.string()),
        JobDescription: v.optional(v.string())
    },
    handler: async (ctx, args) => {
        const interviewQuestion = ctx.db.insert('interviewTable', {
            interviewQuestions: args.interviewQuestions,
            resumeUrl: args.resumeUrl,
            userId: args.userId,
            status: 'draft',
            jobTitle: args.jobTitle,
            JobDescription: args.JobDescription
        })
        return interviewQuestion;
    }
}))

export const getInterviewQuestions = query({
    args: {
        interviewId: v.string()
    },
    handler: async (ctx, args) => {
        const interviewQuestions = await ctx.db
        .query('interviewTable')
        .filter((q) => q.eq(q.field("_id"), args.interviewId))
        .collect();

        return interviewQuestions;
    }
})

export const getAllInterviewQuestions = query({
    args: {},
    handler: async (ctx, args) => {
        const interviewQuestions = await ctx.db
        .query('interviewTable')
        .collect();

        return interviewQuestions;
    }
})