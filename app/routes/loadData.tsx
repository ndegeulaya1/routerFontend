import { Form, useNavigate } from "react-router-dom";
import type { Route } from "./+types/loadData";

export async function clientLoader(): Promise<any> {
  const res = await fetch(
    "https://photo-service.ndegeulayabaton.workers.dev/workers"
  );
  if (!res.ok) throw new Error("Failed to fetch  data");
  const data = await res.json();
  return data;
}

export function HydrateFallback() {
  return <div className="text-2xl">Loading workers...</div>;
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const intent = formData.get("intent");
  const id = formData.get("id");

  if (intent === "delete") {
    await fetch(
      `https://photo-service.ndegeulayabaton.workers.dev/workers/${id}`,
      {
        method: "DELETE",
      }
    );
    return { deleted: true };
  }

  return null;
}

export default function PhotoList({ loaderData }: Route.ComponentProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/add");
  };

  return (
    <div className="max-w-[76rem] mx-auto mb-10">
      <ul>
        {/* ✅ Navigate Button */}

        <div className="flex mt-10 justify-between">
          <h1 className="text-2xl">worker lists</h1>
          <button
            onClick={handleClick}
            className="bg-blue-500 text-white px-4 py-2 rounded mb-4 "
          >
            Add worker
          </button>
        </div>
        {/* ✅ Table */}
        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gender
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Age
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loaderData?.map((worker: any) => (
                <tr key={worker.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {worker.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {worker.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {worker.Phone_no}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {worker.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {worker.gender}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {worker.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex gap-2">
                    {/* ✅ Edit button navigates */}
                    <button
                      onClick={() => navigate(`/edit/${worker.id}`)}
                      className="bg-red-700 text-white px-4 py-2 rounded-lg"
                    >
                      edit
                    </button>

                    <Form
                      method="delete"
                      onSubmit={(e) => {
                        const confirmDelete = window.confirm(
                          "Are you sure you want to delete this worker?"
                        );
                        if (!confirmDelete) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <input type="hidden" name="id" value={worker.id} />
                      <button
                        type="submit"
                        name="intent"
                        value="delete"
                        className="bg-red-700 text-white px-4 py-2 rounded-lg"
                      >
                        delete
                      </button>
                    </Form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ul>
      
    </div>
  );
}
