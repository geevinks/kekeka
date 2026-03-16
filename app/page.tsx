export default function HomePage() {
    return (
    <main className="p-8 min-h-screen bg-gray-100 dark:bg-black textblack dark:text-white">
    <h1 className="text-3xl font-bold mb-4 textcenter">Приветствие!</h1>
    <p className="text-gray-700 dark:text-gray-300 text-center">
    Добро пожаловать в учебное приложение на Next.js с Tailwind CSS
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
   gap-4 mt-8">
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg
   p-4 hover:shadow-lg transition">Карточка 1</div>
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg
   p-4 hover:shadow-lg transition">Карточка 2</div>
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg
   p-4 hover:shadow-lg transition">Карточка 3</div>
    </div>
    </main>
    );
   }