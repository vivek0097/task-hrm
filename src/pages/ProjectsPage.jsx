import AGGridTable from "../components/ag/AGGridTable";
import { projects } from "../data/projects";

export default function ProjectsPage(){
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Project Status</h1>
      <AGGridTable rowData={projects} />
    </div>
  );
}
