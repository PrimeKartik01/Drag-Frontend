
import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/footer";
import ScrollToTop from "./components/scroll-to-top";
import Testimonials from "./components/testimonials";

// Lazy loaded pages
const Home = lazy(() => import("@/pages/home/home"));
const Projects = lazy(() => import("./pages/projects/projects"));
const Contact = lazy(() => import("./pages/contact/contact"));
const About = lazy(() => import("./pages/about/about"));
const Careers = lazy(() => import("./pages/careers/careers"));
const PrivacyPolicy = lazy(
  () => import("./pages/privacy-policy/privacy-policy"),
);
const Blogs = lazy(() => import("./pages/blogs/blogs"));
const BlogDetails = lazy(() => import("./pages/blogs/blog-details"));

// Lazy loaded component
const ProjectDetails = lazy(() =>
  import("@/features/projects/components/project-details").then((module) => ({
    default: module.ProjectDetails,
  }))
);

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="size-10 animate-spin rounded-full border-4 border-gray-300 border-t-[#065b47]" />
        </div>
      }
    >
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blogs/:slug" element={<BlogDetails />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
        <Testimonials />
        <Footer />
      </>
    </Suspense>
  );
}

export default App;
