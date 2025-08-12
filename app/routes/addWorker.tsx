import type { Route } from "./+types/addWorker";
import { redirect } from "react-router-dom";
import { Form, useNavigate } from "react-router-dom";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  const payload = {
    name: formData.get("name"),
    Phone_no:formData.get("phone_no"),
    email: formData.get("email"),
    gender: formData.get("gender"),
    age: Number(formData.get("age")),
    user_id: 1,
    worker_id: Math.floor(Math.random() * 1000), // Generate unique ID
  };

  try {
    const res = await fetch("https://photo-service.ndegeulayabaton.workers.dev/workers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Failed to add worker:", error);
      throw new Error(`Failed to add worker: ${error}`);
    }

    return redirect("/");
  } catch (error) {
    console.error("Error adding worker:", error);
    throw error;
  }
}



export default function AddWorker() {
     const navigate = useNavigate();
    const handleCancel = () => {
    navigate("/"); 
  };
 

  return (
    <form method="post" className="relative flex items-center  justify-center flex-col bg-white max-w-[20rem] mt-20 rounded-lg px-8 py-4 mx-auto">
        <div className="flex flex-col items-center px-8 py-4 gap-4 rounded-lg text-blue-900">
            <input className="p-2 bg-blue-200 rounded-lg" type="text" name="name" placeholder="name"  required/>
             <input className="p-2 bg-blue-200 rounded-lg" type="text" name="phone_no" placeholder="phone no"  required/>
              <input className="p-2 bg-blue-200 rounded-lg" type="text" name="email" placeholder="email"  required/>
               <input className="p-2 bg-blue-200 rounded-lg" type="text" name="gender" placeholder="gender"  required/>
                <input className="p-2 bg-blue-200 rounded-lg" type="number" name="age" placeholder="age" required />
        </div>

        <button type="submit" className="bg-blue-300 px-13 py-2 rounded-lg text-2xl font-semibold">add</button>
        <button type="button" className=" absolute top-0 right-0 px-13 py-2 text-blue-950 rounded-lg text-2xl font-semibold" onClick={handleCancel}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
</svg></button>
    </form>
  );
}
