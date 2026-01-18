"use client";


import { useState } from "react";


export default function ProfilePage() {
const [name, setName] = useState<string>("");
const [email, setEmail] = useState<string>("");


const handleSave = () => {
alert("Profile updated");
};


return (
<div className="max-w-lg bg-white p-6 rounded shadow">
<h1 className="text-xl font-bold mb-4">Profile</h1>


<label>Name</label>
<input
className="w-full border p-2 mb-4"
value={name}
onChange={(e) => setName(e.target.value)}
/>


<label>Email</label>
<input
className="w-full border p-2 mb-4"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>


<button
onClick={handleSave}
className="bg-green-600 text-white px-4 py-2 rounded"
>
Save Profile
</button>
</div>
);
}