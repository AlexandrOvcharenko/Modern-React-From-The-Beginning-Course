import { Link } from "react-router";
import { FaArrowLeft } from "react-icons/fa";
import type { Route } from "./+types/details";
import type { Project } from "~/types";

export async function clientLoader({ request, params }: Route.ClientLoaderArgs) {
  await new Promise((resolve) => setTimeout(resolve, 5000));

  const response = await fetch(`http://localhost:8000/projects/${params.id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch project");
  }

  const project = await response.json();
  return project;
}

export function HydrateFallback() {
  console.log("HydrationFallback");
  return <div>Loading...</div>;
}

const ProjectDetailsPage = ({ loaderData }: Route.ComponentProps) => {
  const project = loaderData as Project;

  return (
    <>
      <Link
        to="/projects"
        className="flex items-center text-blue-400 hover:text-blue-500 mb-6"
      >
        <FaArrowLeft className="mr-2" /> Back To Projects
      </Link>
      <div className="grid gap-8 md:grid-cols-2 items-start">
        <div>
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-lg shadow-md"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-blue-400 mb-4">
            {project.title}
          </h1>
          <p className="text-gray-300 mb-6">{project.description}</p>
          <a
            href={project.url}
            target="_blank"
            className="inline-block text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
          >
            View Live Site →
          </a>
        </div>
      </div>
    </>
  );
};

export default ProjectDetailsPage;