interface Message {
id: string;
name: string;
phone: string;
message: string;
}


export default function MessagesPage() {
const messages: Message[] = [
{ id: "1", name: "Rahim", phone: "017xxxx", message: "Is it available?" },
];


return (
<div>
<h1 className="text-2xl font-bold mb-4">Messages</h1>


{messages.map((msg) => (
<div key={msg.id} className="bg-white p-4 rounded shadow mb-3">
<p><strong>Name:</strong> {msg.name}</p>
<p><strong>Phone:</strong> {msg.phone}</p>
<p><strong>Message:</strong> {msg.message}</p>
</div>
))}
</div>
);
}