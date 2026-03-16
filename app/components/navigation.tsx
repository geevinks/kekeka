import Link from "next/link";
export default function Navigation() {
 return (
 <nav className="flex justify-center space-x-4 bg-gray-200 dark:bggray-900 p-4 rounded mb-6">
 <Link href="/" className="text-blue-600 dark:text-blue-400
hover:underline">Домой</Link>
 <Link href="/about" className="text-blue-600 dark:text-blue-400
hover:underline">О нас</Link>
 <Link href="/contact" className="text-blue-600 dark:text-blue-400
hover:underline">Контакты</Link>

<Link href="/blog" className="text-blue-600 dark:text-blue-400
hover:underline">блоге</Link>
 <Link href="/gallery" className="text-blue-600 dark:text-blue-400
hover:underline">галерея</Link>
 <Link href="/profile" className="text-blue-600 dark:text-blue-400
hover:underline">Профели</Link>
 <Link href="/projects" className="text-blue-600 dark:text-blue-400
hover:underline">проекты</Link>




 </nav>
 );
}