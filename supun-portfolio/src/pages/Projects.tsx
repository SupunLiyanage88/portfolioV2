import { Link } from 'react-router-dom';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Project One',
      description: 'A description of your first amazing project',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    },
    {
      id: 2,
      title: 'Project Two',
      description: 'A description of your second innovative project',
      technologies: ['Vite', 'React Router', 'Node.js'],
    },
    {
      id: 3,
      title: 'Project Three',
      description: 'A description of your third creative project',
      technologies: ['JavaScript', 'CSS', 'HTML'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center py-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">My Projects</h1>
          <p className="text-xl text-gray-600 mb-8">
            Check out some of my recent work
          </p>
          <Link
            to="/"
            className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Back to Home
          </Link>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Projects;
