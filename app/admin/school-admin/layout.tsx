import SchoolSideNav from "@/components/side-navs/schools-nav/school-nav"
export default function SUPER_ADMIN_LAYOUT({
      children,
}: Readonly<{
      children:React.ReactNode
}>) {
      return <>
            <main>
                  <SchoolSideNav/>
                  {children}
      </main>
      </>
}