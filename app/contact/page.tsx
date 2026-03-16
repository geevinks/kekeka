export default function ContactPage() {
    return <form className="max-w-md mx-auto p-4 bg-white dark:bg-gray-800 rounded
    shadow space-y-4">
     <input className="w-full p-2 border border-gray-300 rounded"
    placeholder="Имя" />
     <input className="w-full p-2 border border-gray-300 rounded"
    placeholder="Email" />
     <textarea className="w-full p-2 border border-gray-300 rounded"
    placeholder="Сообщение"></textarea>
     <button className="bg-green-500 text-white px-4 py-2 rounded hover:bggreen-600 transition">Отправить</button>
    </form>;
   }