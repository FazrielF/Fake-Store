import { useEffect, useState } from "react";
import { Card } from "flowbite-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState([]);

  async function getUser() {
    const url = "https://api.escuelajs.co/api/v1/users/1";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setUser(result);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getUser();
  });

  return (
    <>
    <h1 className="font-bold text-2xl m-15">Halaman Profile {user.name}</h1>
      <div className="w-full flex justify-center my-5">
        <Card className="max-w-sm w-full">
          <div className="flex flex-col items-center pb-10">
            <img
              alt="User image"
              height="96"
              src={user.avatar}
              width="96"
              className="mb-3 rounded-full shadow-lg"
            />
            <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
              {user.name}
            </h5>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {user.email}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {user.role}
            </span>
            <div className="mt-4 flex space-x-3 lg:mt-6">
              <Link
                to="/"
                className="inline-flex items-center rounded-lg bg-cyan-700 px-4 py-2 text-center text-sm font-medium text-white hover:bg-cyan-800"
              >
                Kembali
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
