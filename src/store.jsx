import { create } from 'zustand'
import { persist } from "zustand/middleware";
const useAppStore = create()  (
    persist(
        (set)=>({
           userid: "" ,
           setUserId:(id) => set (() => ({userid:id}))
        }),
        {
            name:"app-storge"
        }
    )
)
export default useAppStore