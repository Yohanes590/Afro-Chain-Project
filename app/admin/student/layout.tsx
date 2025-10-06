import STUDENT_NAV from "@/components/side-navs/student-nav/student-nav";
export default function StudentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body cz-shortcut-listen="true">
        <STUDENT_NAV/>
        {children}
      </body>
    </html>
  );
}
