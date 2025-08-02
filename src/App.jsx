import { Themeprovider } from "@/components/theme-provider"
import Router from "./Router"
import { Toaster } from "sonner"
function App() {
  return (
    <Themeprovider defaultTheme="Light" storageKey="vite-ui-theme">
     <Router/>
     <Toaster/>
    </Themeprovider>
  )
}

export default App