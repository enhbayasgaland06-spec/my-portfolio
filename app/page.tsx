import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 
      pt-20 transition-colors duration-300">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 
        flex flex-col items-center text-center">
        
        {/* Badge */}
        <div className="mb-6 px-4 py-2 rounded-full 
          bg-blue-100 dark:bg-blue-900/30 
          text-blue-600 dark:text-blue-400 text-sm font-medium">
          👋 Сайн уу! Тавтай морилно уу
        </div>

        {/* Нэр */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6
          text-gray-900 dark:text-white">
          Би{' '}
          <span className="text-transparent bg-clip-text 
            bg-gradient-to-r from-blue-600 to-purple-600">
            ЭнхБаясгалан
          </span>
        </h1>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-6
          text-gray-600 dark:text-gray-300">
          Full Stack Developer
        </h2>

        {/* Description */}
        <p className="text-lg text-gray-500 dark:text-gray-400 
          max-w-2xl mb-10 leading-relaxed">
          Next.js, TypeScript, Node.js, PostgreSQL ашиглан 
          бодит асуудлыг шийдэх вэб апп хийдэг хөгжүүлэгч.
          Монголын технологийн салбарт хувь нэмрээ оруулахыг зорьдог.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mb-16">
          <Link href="/projects"
            className="px-8 py-3 rounded-xl font-semibold
              bg-blue-600 hover:bg-blue-700 
              text-white transition-colors">
            Projects харах →
          </Link>
          <Link href="/contact"
            className="px-8 py-3 rounded-xl font-semibold
              border-2 border-gray-300 dark:border-gray-600
              text-gray-700 dark:text-gray-300
              hover:border-blue-500 dark:hover:border-blue-500
              transition-colors">
            Холбоо барих
          </Link>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap justify-center gap-3">
          {[
            'Next.js', 'TypeScript', 'React', 
            'Node.js', 'PostgreSQL', 'Prisma',
            'Tailwind CSS', 'Socket.io'
          ].map((tech) => (
            <span key={tech}
              className="px-4 py-2 rounded-lg text-sm font-medium
                bg-gray-100 dark:bg-gray-800
                text-gray-700 dark:text-gray-300
                border border-gray-200 dark:border-gray-700">
              {tech}
            </span>
          ))}
        </div>

      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-3 gap-8 
          p-8 rounded-2xl
          bg-gray-50 dark:bg-gray-800/50
          border border-gray-200 dark:border-gray-700">
          {[
            { number: '10+', label: 'Projects хийсэн' },
            { number: '3+', label: 'Сар практик' },
            { number: '5+', label: 'Технологи' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold 
                text-blue-600 dark:text-blue-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}