
import React from 'react'
import Image from "../components/Image";
import { getAvatarPath } from '../util/imageKitHelper';
import { useGetAllUsers }  from "../tanstack/queries/usersQueries";

const ManagerUsers = () => {

  // Fetch all blogs
  const {
    data: users = [],
  } = useGetAllUsers();

  return (
    <div className="p-4 space-y-8">
    {/* USERS SECTION */}
   
      <section>
      <div className='flex items-center justify-between mb-3'>
          <h2 className="text-xl mb-2 textcol">Manage Users</h2>
      </div>


        <div className="overflow-x-auto">
          <table className="w-full border border-gray-700">
            <thead className="bg-gray-800 text-left">
              <tr>
                <th className="px-4 py-2">Avatar</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">CreatedAt</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-t border-gray-700 hover:bg-gray-800/40 transition"
                  >
                    {/* Avatar */}
                    <td className="px-4 py-2">
                     <Image
                         src={getAvatarPath(user.userAvatar)}
                        className="h-10 w-10 rounded-full object-cover"
                        alt={user.name}
                      />
                    </td>

                    {/* Name */}
                    <td className="px-4 py-2 text-gray-200 font-medium">
                      {user.name}
                    </td>

                    {/* Email */}
                    <td className="px-4 py-2 text-gray-400">
                      {user.email}
                    </td>

                    {/* created at */}
                    <td className="px-4 py-2 text-gray-400">
                      {user.createdAt}
                    </td>

                    {/* Role */}
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold
                          ${user.role === "admin"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-green-500/20 text-green-400"}
                        `}
                      >
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
          </table>
        </div>
      </section>
      </div>
  )
}

export default ManagerUsers;