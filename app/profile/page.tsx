import Image from 'next/image';

export default function ProfilePage() {
  const user = {
    name: 'Олегъ',
    age: 25,
    photo: '/image/klu.jpg',
  };

  return (
    <div className="profile">
      <h1>Профиль пользователя</h1>
      <Image
        src={user.photo}
        alt={`${user.name}`}
        width={200}
        height={200}
      />
      <p><strong>Имя:</strong> {user.name}</p>
      <p><strong>Возраст:</strong> {user.age} лет</p>
    </div>
  );
}
