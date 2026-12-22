import Navbar from "~/component/Navbar";
import type { Route } from "./+types/home";
import { resumes } from "../../constants";
import { ResumeCrad } from "~/component/ResumeCrad";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Resume Analyzer" },
    { name: "description", content: "Welcome to the Resume Analyzer!" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover bg-center min-h-screen flex flex-col items-center justify-center">
    <Navbar />
    <section className="main-section">
      <div className="page-heading">
        <h1>Track your Applications</h1>
        <h2>Manage and analyze your job applications with ease</h2>

      </div>
    </section>
    {
      resumes.length > 0 && (
        <div className="resumes-section py -30x">
          {resumes.map((resume) => (
            <ResumeCrad key={resume.id} resume={resume} />
          ))}
        </div>
      )
    }
  </main>
}
