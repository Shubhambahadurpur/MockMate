import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const createUser = mutation(({
    args: {
        name: v.string(),
        email: v.string(),
        imageUrl: v.string()
    },
    handler: async (ctx, args) => {
        // find user with email
        const user = await ctx.db.query("userTable").filter(q => q.eq(q.field('email'), args.email)).collect();
        if (user?.length === 0) {
            // if user not exists create one
            const newUser = await ctx.db.insert("userTable", {
                name: args.name,
                email: args.email,
                imageUrl: args?.imageUrl
            })
            return newUser;
        }

        // if user exist return that
        return user[0];

    }
}))