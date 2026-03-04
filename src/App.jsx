import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectSideBar from "./components/ProjectSidebar";
import SelectedProject from "./components/SelectedProject";

function App() {
  const [projectSelect, setProjectSelect] = useState({
    //? undefined means no project is selected and null means we are adding the new project
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
  });

  //? setting the state as we are adding the new task in the tasks[] and also generate the taskId for identifying the task also getting the id of project for selectedProjectId
  const handleAddtask = (text) => {
    setProjectSelect((prevState) => {
      const taskId = Math.random();
      const newTask = {
        text: text,
        projectId: prevState.selectedProjectId,
        id: taskId,
      };
      return {
        ...prevState,
        tasks: [...prevState.tasks, newTask],
      };
    });
  };

  //? setting the state as we are deleting the task as per the id we are getting here and also compare with filter method task.id should not equal to getting id
  const handleDeleteTask = (id) => {
    setProjectSelect((prevState) => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter((task) => task.id !== id),
      };
    });
  };

  //? setting the state for showing the NewProject Component as selectedProjectId: null,
  const handleStartAddProject = () => {
    setProjectSelect((prevState) => {
      return {
        ...prevState,
        //? null means we are adding the new project and undefined means no project is selected
        selectedProjectId: null,
      };
    });
  };

  //? setting the state for showing the details of selectedProject form the projectsidebar
  const handleSelectProject = (id) => {
    setProjectSelect((prevState) => {
      return {
        ...prevState,
        selectedProjectId: id,
      };
    });
  };

  //? setting the state for showing the NoProjectSelected Component as selectedProjectId: undefined,
  const handleCancelAddProject = () => {
    setProjectSelect((prevState) => {
      return {
        ...prevState,
        selectedProjectId: undefined,
      };
    });
  };

  //? here we are updating the state with the previus project and the new project as well and the data is coming form NewProject.jsx
  const handleAddProject = (projectData) => {
    setProjectSelect((prevState) => {
      const newProject = {
        ...projectData,
        id: Math.random(),
      };
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: [...prevState.projects, newProject],
      };
    });
  };

  //? updateing the state as per the deleted project here we used the filter method to match the id of selectedproject id
  const handleDeleteSelectProject = () => {
    setProjectSelect((prevState) => {
      return {
        ...prevState,
        selectedProjectId: null,
        projects: prevState.projects.filter(
          (project) => project.id !== prevState.selectedProjectId
        ),
      };
    });
  };

  console.log(projectSelect);

  //? normal javascript function written for finding the element in the array by ID
  const selectedProject = projectSelect.projects.find(
    (project) => project.id === projectSelect.selectedProjectId
  );

  let content = (
    <SelectedProject
      project={selectedProject}
      onDeleteProject={handleDeleteSelectProject}
      onAddTask={handleAddtask}
      onDeleteTask={handleDeleteTask}
      tasks={projectSelect.tasks}
    />
  );

  if (projectSelect.selectedProjectId === null) {
    content = (
      <NewProject
        onAddProject={handleAddProject}
        onCancelProject={handleCancelAddProject}
      />
    );
  } else if (projectSelect.selectedProjectId === undefined) {
    content = <NoProjectSelected onStartAddProjet={handleStartAddProject} />;
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectSideBar
        onStartAddProjet={handleStartAddProject}
        projects={projectSelect.projects}
        onSelectProject={handleSelectProject}
        selectedProjectID={projectSelect.selectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
