// components/Card.jsx

export interface CardInfo{
  id:string
  images:string[];
  title:string;
  description:string
}

const Card = ({ images, title, description }:CardInfo) => {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-lg transition-shadow duration-300">
      <img
        src={images[0]}
        alt={title}
        loading="lazy"
       
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          {title}
        </h2>

        {description && (
          <p className="text-gray-600 text-sm">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default Card;