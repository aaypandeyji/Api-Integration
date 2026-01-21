import { useState } from "react";
import axios from "axios";
import type { TodoItem } from "../shared/interface";

const Home = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [data, setData] = useState<TodoItem[]>([]);
  const [responseMessage, setResponseMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Make POST request to send data
    axios
      .post("https://jsonplaceholder.typicode.com/posts", {
        title,
        body,
      })
      .then((response) => {
        setData((prevData) => [...prevData, response.data]);
        setResponseMessage("Post created successfully!");
      })
      .catch(() => {
        setResponseMessage("Error while creating post");
      });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 mx-2">Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="block border border-gray-300 p-2 mb-4 mx-2 w-[300px]"
        />
        <textarea
          placeholder="Post Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="block border border-gray-300 p-2 mb-4 mx-2 w-[300px] h-[100px]"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 mx-auto ml-2 rounded"
        >
          Create Post
        </button>
      </form>
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <h3 className="font-bold">{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
      {responseMessage && <p>{responseMessage}</p>}
    </div>
  );
};

export default Home;
