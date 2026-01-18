"use client";


import { useParams } from "next/navigation";
import { useState } from "react";


export default function EditPostPage() {
const { id } = useParams<{ id: string }>();


const [title, setTitle] = useState<string>("");
const [price, setPrice] = useState<number>(0);


const handleUpdate = () => {
alert(`Post ${id} updated`);
};


return (
<div className="max-w-xl bg-white p-6 rounded shadow">
<h1 className="text-xl font-bold mb-4">Edit Post</h1>


<label className="block mb-2">Title</label>
<input
className="w-full border p-2 mb-4"
value={title}
onChange={(e) => setTitle(e.target.value)}
/>


<label className="block mb-2">Price</label>
<input
type="number"
className="w-full border p-2 mb-4"
value={price}
onChange={(e) => setPrice(Number(e.target.value))}
/>


<button
onClick={handleUpdate}
className="bg-blue-600 text-white px-4 py-2 rounded"
>
Update Post
</button>
</div>
);
}