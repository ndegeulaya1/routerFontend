import type { Route } from "./+types/editWorker";
import { redirect } from "react-router-dom";
import { Form, useNavigate } from "react-router-dom";
import type { LoaderFunctionArgs } from "react-router-dom";


type Worker = {
  worker_id: number;  
  user_id: number;
  name: string;
  email: string;
  Phone_no: string;
  gender: string;
  age: number;
};

export async function clientLoader({
  params,
}: LoaderFunctionArgs): Promise<Worker> {
  const id = params.id!;
  const res = await fetch(
    `https://photo-service.ndegeulayabaton.workers.dev/workers/${id}`
  );
  if (!res.ok) throw new Error("Failed to fetch worker");

  const data: Worker[] = await res.json();
  return data[0]; // take the first worker in the array
}






export async function action({ request, params }: Route.ActionArgs) {
  const id = params.id!; // worker_id

  const formData = await request.formData();

  const user_id = formData.get("user_id") ?? 1; // example fallback

  const update = {
    worker_id: Number(id),
    user_id: Number(user_id),
    name: formData.get("name"),
    email: formData.get("email"),
    Phone_no: String(formData.get("Phone_no")),
    gender: formData.get("gender"),
    age: Number(formData.get("age")),
  };

  try {
    const res = await fetch(`https://photo-service.ndegeulayabaton.workers.dev/workers/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(update),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Failed to update worker:", error);
      throw new Error(`Failed to update worker: ${error}`);
    }

    return redirect("/");
  } catch (error) {
    console.error("Error updating worker:", error);
    throw error;
  }
}


export default function Worker({ loaderData }: { loaderData: Worker }) {
  const navigate = useNavigate();
  const handleCancel = () => {
    navigate("/"); 
  };
  return (
    <form method="post" className=" max-w-[20rem] rounded-lg mx-auto bg-white text-black flex flex-col items-center mt-20 px-10 py-5 gap-5">
  <input type="hidden" name="worker_id" value={loaderData.worker_id} />
  <input type="hidden" name="user_id" value={loaderData.user_id} />

  <input
    className="bg-blue-500 p-2 rounded-lg "
    placeholder="name"
    defaultValue={loaderData.name}
    name="name"
  />
  <input
    className="bg-blue-500 p-2 rounded-lg "
    placeholder="email"
    defaultValue={loaderData.email}
    name="email"
  />
  <input
    className="bg-blue-500 p-2 rounded-lg "
    placeholder="phone"
    defaultValue={loaderData.Phone_no}
    name="Phone_no"
  />
  <input
    className="bg-blue-500 p-2 rounded-lg "
    placeholder="gender"
    defaultValue={loaderData.gender}
    name="gender"
  />
  <input
    className="bg-blue-500 p-2 rounded-lg "
    placeholder="age"
    defaultValue={loaderData.age}
    type="number"
    name="age"
  />
<div className="flex gap-3 items-center text-white">
  <button className="bg-blue-800 rounded-lg px-4 py-2" type="submit">update</button>
  <button className="bg-blue-800 rounded-lg px-4 py-2" type="button" onClick={handleCancel}>cancel</button>
  </div>
</form>

  );
}
