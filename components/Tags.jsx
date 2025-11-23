import { Landmark, Mountain, Pizza, Sprout, TreePalm } from 'lucide-react';

export default function Tags() {
  const item_tags = [
    {
      name: 'Pantai',
      icon: TreePalm,
      color: 'text-yellow-500', // vibes pantai lebih cocok warna cerah
    },
    {
      name: 'Gunung',
      icon: Mountain,
      color: 'text-green-600', // hijau natural
    },
    {
      name: 'Alam',
      icon: Sprout,
      color: 'text-teal-500', // segar & natural
    },
    {
      name: 'Budaya',
      icon: Landmark,
      color: 'text-purple-600', // elegan & heritage vibes
    },
    {
      name: 'Kuliner',
      icon: Pizza,
      color: 'text-red-500', // fun, menarik untuk makanan
    },
  ];

  return (
    <main className="flex flex-wrap items-center gap-5 px-6 mx-auto p-3 py-12">
      {item_tags.map((item, i) => {
        const Icon = item.icon;
        return (
          <div key={i} className="group rounded-md hover:border-orange-200 border-2 p-4 px-10 border-gray-200 flex flex-col gap-3 items-center justify-center">
            <Icon className={item.color} />
            <p className='group-hover:text-orange-500'>{item.name}</p>
          </div>
        );
      })}
    </main>
  );
}
