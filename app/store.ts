import { configureStore } from "@reduxjs/toolkit"
import userDetailReducer from "./features/user/userDetailSlice"
import { Id } from "@/convex/_generated/dataModel"

export interface userDetail {
    name: string,
    email: string,
    imageUrl: string,
    userId: Id<"userTable">
}

export const store = configureStore({
    reducer: {
        userDetail: userDetailReducer
    }
})

export interface RootState {
  userDetail: userDetail
}