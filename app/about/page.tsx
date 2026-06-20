export default function About() {
  const skills = {
    'Frontend': ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
    'Backend': ['Node.js', 'Express', 'REST API', 'Socket.io', 'JWT'],
    'Database': ['PostgreSQL', 'Prisma', 'MongoDB'],
    'Tools': ['Git', 'GitHub', 'Postman', 'VS Code'],
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 
      pt-24 pb-16 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold 
            text-gray-900 dark:text-white mb-4">
            Миний{' '}
            <span className="text-transparent bg-clip-text 
              bg-gradient-to-r from-blue-600 to-purple-600">
              тухай
            </span>
          </h1>
        </div>

        {/* Bio */}
        <div className="bg-gray-50 dark:bg-gray-800 
          rounded-2xl p-8 mb-10
          border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold 
            text-gray-900 dark:text-white mb-4">
            👨‍💻 Танилцуулга
          </h2>
          <p className="text-gray-600 dark:text-gray-300 
            leading-relaxed mb-4">
            Би ЭнхБаясгалан, ШУТИС-д суралцаж буй 
            Full Stack Developer. Next.js, TypeScript, 
            Node.js, PostgreSQL технологиудыг ашиглан 
            бодит апп хийдэг.
          </p>
          <p className="text-gray-600 dark:text-gray-300 
            leading-relaxed">
            Монголын технологийн салбарт хувь нэмрээ оруулах, 
            remote ажиллах, дэлхийг тойрон аялах мөрөөдөлтэй. 
            Гитар тоглох, стратегийн тоглоом тоглох дуртай.
          </p>
        </div>

        {/* Skills */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold 
            text-gray-900 dark:text-white mb-6">
            🛠️ Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}
                className="bg-gray-50 dark:bg-gray-800 
                  rounded-2xl p-6
                  border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white 
                  mb-4 text-lg">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill}
                      className="px-3 py-1 rounded-lg text-sm
                        bg-blue-100 dark:bg-blue-900/30
                        text-blue-600 dark:text-blue-400
                        font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-gray-50 dark:bg-gray-800 
          rounded-2xl p-8
          border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold 
            text-gray-900 dark:text-white mb-6">
            🎓 Боловсрол
          </h2>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl
              bg-blue-100 dark:bg-blue-900/30
              flex items-center justify-center text-2xl flex-shrink-0">
              🏫
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                ШУТИС
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Монголын Шинжлэх Ухаан Технологийн Их Сургууль
              </p>
              <p className="text-blue-600 dark:text-blue-400 text-sm mt-1">
                Программ хангамж, Компьютерийн ухаан
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}