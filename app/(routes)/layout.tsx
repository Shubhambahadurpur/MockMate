import AppHeader from "./_components/AppHeader"

const Dashboardlayout = ({children}: any) => {
  return (
    <div>
        <AppHeader />
        {children}
        </div>
  )
}

export default Dashboardlayout