import { BiBookmark } from "react-icons/bi";
import { FaStar, FaEye, FaShareAlt } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    published_date,
    thumbnail_url,
    details,
    rating,
    total_view,
  } = news;

  // Format date
  const formattedDate = new Date(author?.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-lg rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300">
      {/* Author Section */}
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 h-10 rounded-full">
              <img src={author?.img} alt={author?.name} />
            </div>
          </div>
          <div>
            <h2 className="font-semibold text-sm text-gray-800">
              {author?.name}
            </h2>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>

        <div className="text-gray-500 flex gap-2">
            <BiBookmark></BiBookmark>
        <FaShareAlt />
        </div>
        
      </div>

      {/* Image Section */}
      <figure>
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-56 object-cover"
        />
      </figure>

      {/* Title + Details */}
      <div className="p-5">
        <h2 className="text-lg font-bold text-gray-800 mb-2 hover:text-primary cursor-pointer">
          {title}
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          {details.slice(0, 180)}...
          <span className="text-primary font-medium cursor-pointer">
            Read More
          </span>
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-5 pb-4">
        <div className="flex items-center gap-1 text-warning">
          {[...Array(rating.number)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 text-sm ml-1">{rating.number}.0</span>
        </div>

        <div className="flex items-center gap-1 text-gray-500">
          <FaEye className="text-lg" />
          <span className="text-sm">{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
