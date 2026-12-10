import type { Route } from "./+types/index";

export async function loader({ request }: Route.LoaderArgs) {
  const response = await fetch("http://localhost:8000/projects");
  const projects = await response.json();
  return { projects };
}

const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  const { projects } = loaderData;
  console.log(projects);
  return (
    <section>
      <h2 className="text-3xl text-white font-bold mb-8">🚀 Projects</h2>
    </section>
  );
};

export default ProjectsPage;
