import { useEffect, useState } from "react";
import axios from "axios";
import type { TodoItem } from "../shared/interface";

const About = () => {
    const [data, setData] = useState<TodoItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      
        // Make GET request to fetch data
        axios
            .get("https://jsonplaceholder.typicode.com//comments")
            .then((response) => {
                setData(response.data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="p-4 overflow-y-auto">
            <h1 className="font-bold text-2xl">Comments</h1>
            <ul className="list-disc pl-5">
                {data?.map((comments) => (
                    <li key={comments.id} className="mb-2">
                        <strong>{comments.name}</strong> ({comments.email}): {comments.body}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default About;