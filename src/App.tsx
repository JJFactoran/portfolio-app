import NavbarComponent from "./components/Navbar";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";

function App() {
  return (
    <>
      <NavbarComponent />
      {/* Hero section */}
      <div className="mx-auto max-w-7xl px-6 py-5">
        <div className="mt-2 md:mt-20 grid gap-4 w-full md:w-1/2 max-w-2xl">
          <h4 className="text-sm md:text-md">Hello!</h4>
          <h1 className="text-3xl md:text-4xl font-bold">I'm John Jefferson</h1>
          <h4 className="text-lg md:text-xl text-primary">
            Frontend-Focused Full-Stack Developer
          </h4>
          <p className="text-sm md:text-md">
            Building scalable, high-performance web applications with React and
            TypeScript, focused on modern frontend architecture and user
            experience.
          </p>
          <p className="text-sm md:text-md">
            7 years of experience delivering enterprise systems, SPA migrations,
            reusable UI libraries, and end-to-end features in Agile teams.
          </p>
          <div className="flex flex-col md:flex-row gap-6 mt-2">
            <button className="w-full md:w-48 rounded-full bg-primary px-6 py-2 text-sm font-bold hover:bg-primary-hover">
              <div className="flex items-center justify-center gap-2">
                <FileDownloadOutlinedIcon />
                <span>Download CV</span>
              </div>
            </button>
            <button className="w-full md:w-auto rounded-full bg-[#0a66c2] px-6 py-2 text-sm font-bold hover:bg-[#0a66c2]/90">
              <div className="flex items-center justify-center gap-2">
                Linkedin
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
