import { Link } from "react-router-dom";

function NewsCard({ article }) {
  const { author, description, publishedAt, source, title, url, urlToImage } =
    article;

  return (
    <div className="max-w-md bg-white dark:text-white dark:bg-gray-900 dark: hover:scale-105 transition-all rounded-xl shadow-md hover:shadow-lg overflow-hidden duration-400">
      <img
        src={urlToImage}
        alt={title}
        className="w-full h-48 bg-gray-400 object-cover"
      />
      <div className="p-4">
        <Link to={url}>
          <h2 className="font-semibold text-xl text-gray-800 hover:text-blue-600 duration-300 dark:text-gray-200">
            {title}
          </h2>
        </Link>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          {description?.length > 100
            ? description.slice(0, 100) + "...."
            : description || "No description available"}
        </p>
        <div className="text-sm mt-4 text-gray-500 dark:text-gray-300 ">
          <span>By: {author || "Unknown"}. </span>
          <span>{new Date(publishedAt).toLocaleDateString()}</span>
        </div>
        <div className="text-sm font-semibold text-blue-500 mt-3">
          Source: {source.name}
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
