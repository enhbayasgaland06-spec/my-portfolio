export default function Contact() {
  const contacts = [
    {
      icon: '📧',
      label: 'Email',
      value: 'enhbayasgaland06@gmail.com',
      href: 'mailto:чиний@email.com',
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'linkedin.com/in',
      href: 'https://linkedin.com/in',
    },
    {
      icon: '🐙',
      label: 'GitHub',
      value: 'github.com',
      href: 'https://github.com',
    },
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 
      pt-24 pb-16 transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold 
            text-gray-900 dark:text-white mb-4">
            Холбоо{' '}
            <span className="text-transparent bg-clip-text 
              bg-gradient-to-r from-blue-600 to-purple-600">
              барих
            </span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Ажлын санал, хамтын ажиллагаа — чөлөөтэй бичээрэй!
          </p>
        </div>

        {/* Contact cards */}
        <div className="space-y-4 mb-12">
          {contacts.map((contact) => (
            <a key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-2xl
                bg-gray-50 dark:bg-gray-800
                border border-gray-200 dark:border-gray-700
                hover:border-blue-500 dark:hover:border-blue-500
                hover:shadow-lg transition-all duration-300
                group">
              <div className="w-12 h-12 rounded-xl
                bg-blue-100 dark:bg-blue-900/30
                flex items-center justify-center text-2xl">
                {contact.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {contact.label}
                </p>
                <p className="font-semibold 
                  text-gray-900 dark:text-white
                  group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {contact.value}
                </p>
              </div>
              <span className="text-gray-400 group-hover:text-blue-500 
                transition-colors text-xl">
                →
              </span>
            </a>
          ))}
        </div>

        {/* Available badge */}
        <div className="text-center p-6 rounded-2xl
          bg-green-50 dark:bg-green-900/20
          border border-green-200 dark:border-green-800">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"/>
            <span className="font-semibold text-green-600 dark:text-green-400">
              Ажлын хайж байна
            </span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Junior Full Stack Developer ажил хайж байна
          </p>
        </div>

      </div>
    </main>
  )
}