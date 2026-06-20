

const projects = [
  {
    title: 'Chat App',
    description: 'Socket.io ашиглан бодит цагийн мессеж илгээх апп. Өрөө үүсгэх, бүртгэл, нэвтрэх боломжтой.',
    tech: ['Next.js', 'TypeScript', 'Socket.io', 'PostgreSQL', 'Prisma'],
    github: 'https://github.com/чиний_username/chat-app',
    color: 'from-blue-600 to-purple-600'
  },
  {
    title: 'Todo App',
    description: 'JWT authentication ашиглан хэрэглэгч бүр өөрийн todo-г удирдах full stack апп.',
    tech: ['Next.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT'],
    github: 'https://github.com/чиний_username/todo-app',
    color: 'from-green-600 to-teal-600'
  },
  {
    title: 'Portfolio',
    description: 'Dark/Light mode бүхий хувийн portfolio сайт. Next.js + TypeScript + Tailwind CSS.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/чиний_username/portfolio',
    color: 'from-orange-600 to-red-600'
  },
]

export default function Projects() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 
      pt-24 pb-16 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold 
            text-gray-900 dark:text-white mb-4">
            Миний{' '}
            <span className="text-transparent bg-clip-text 
              bg-gradient-to-r from-blue-600 to-purple-600">
              Projects
            </span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Сурах явцад хийсэн бодит projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title}
              className="rounded-2xl overflow-hidden border
                border-gray-200 dark:border-gray-700
                bg-white dark:bg-gray-800
                hover:shadow-xl transition-all duration-300
                hover:-translate-y-1">

              {/* Color bar */}
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />

              <div className="p-6">
                {/* Title */}
                <h3 className="text-xl font-bold 
                  text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 dark:text-gray-400 
                  text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t}
                      className="px-2 py-1 text-xs rounded-md
                        bg-gray-100 dark:bg-gray-700
                        text-gray-600 dark:text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>

                {/* GitHub link */}
                <a href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium
                    text-blue-600 dark:text-blue-400 
                    hover:underline">
                  GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}