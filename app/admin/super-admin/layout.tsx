import SUPER_ADMIN_SIDE_NAV from "@/components/side-navs/super-admin/super-side-nav"

export default function SUPER_ADMIN_LAYOUT({
      children,
}: Readonly<{
      children:React.ReactNode
}>) {
      return <>
            <main>
                  <SUPER_ADMIN_SIDE_NAV/>
                  {children}
      </main>
      </>
}