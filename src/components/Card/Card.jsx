function Card({ title, description, image }) {
  return (
    <div className="w-72 bg-white rounded-xl shadow-md p-4 text-center">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-lg"
      />

      <h2 className="text-xl font-semibold mt-4">{title}</h2>

      <p className="text-gray-600 text-sm mt-2">
        {description}
      </p>

      <button
        onClick={() => alert(title)}
        className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        Дізнатися більше
      </button>
    </div>
  );
}

export default Card;