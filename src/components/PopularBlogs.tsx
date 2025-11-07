import { MessageCircle, ThumbsUp } from "lucide-react";

const blogs = [
  {
    title: "Understanding React Hooks",
    author: "hasan",
    likes: 142,
    comments: 200,
  },
  {
    title: "Understanding React Hooks",
    author: "ahmad",
    likes: 22,
    comments: 113,
  },
  {
    title: "Understanding React Hooks",
    author: "omer",
    likes: 42,
    comments: 213,
  },
  {
    title: "Understanding React Hooks",
    author: "hasan",
    likes: 99,
    comments: 400,
  },
];
const PopularBlogs = () => {
  return (
    <div>
      <div className="bg-white w-[370px] p-5 ml-5 mt-4 border rounded">
        <h2 className="text-xl font-bold mb-5">Popular Blogs</h2>
        <ul>
          {blogs.map((blog, index) => (
            <li key={index} className="mb-4">
              <div className="flex justify-between items-center">
                <span className="font-bold mb-2">{blog.title}</span>
              </div>
              <span className=" text-gray-600">Publish BY {blog.author}</span>
              <div className="flex items-center mt-2">
                <MessageCircle size={16} />
                <span className="mr-5 ml-1 text-gray-600">{blog.likes}</span>
                <ThumbsUp size={16} />
                <span className="ml-2 mr-2 text-gray-600">{blog.comments}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PopularBlogs;
