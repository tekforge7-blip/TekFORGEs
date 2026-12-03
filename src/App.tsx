import { BrowserRouter, Route, Routes } from "react-router-dom"
import RootLayout from "@/layouts/RootLayout"
import AboutPage from "@/pages/AboutPage"
import AcademyPage from "@/pages/AcademyPage"
import AgencyPage from "@/pages/AgencyPage"
import CommunityPage from "@/pages/CommunityPage"
import ContactPage from "@/pages/ContactPage"
import HomePage from "@/pages/HomePage"
import NotFoundPage from "@/pages/NotFoundPage"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="academy" element={<AcademyPage />} />
          <Route path="agency" element={<AgencyPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
