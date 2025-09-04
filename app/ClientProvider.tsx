'use client'

import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs"
import { useMutation } from "convex/react";
import { useEffect } from "react";
import { useDispatch } from 'react-redux'
import { addDetails } from "./features/user/userDetailSlice";

const ClientProvider = ({ children }: any) => {
  const { user } = useUser();
  const createUser = useMutation(api.userFunction.createUser)
  const dispatch = useDispatch();

  useEffect(() => {
    if (user)
      createNewUser();
  }, [user])

  const createNewUser = async () => {
    const result: any = await createUser({
      name: user?.fullName ?? '',
      email: user?.emailAddresses[0]?.emailAddress ?? '',
      imageUrl: user?.imageUrl ?? ''
    })
    dispatch(addDetails({
      name: result?.name ?? '',
      email: result?.email ?? '',
      imageUrl: result?.imageUrl ?? '',
      userId: result?._id
    }))
    return result;


  }
  return (
    <div> {children} </div>
  )
}

export default ClientProvider