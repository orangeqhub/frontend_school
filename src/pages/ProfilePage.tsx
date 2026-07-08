// import { useEffect, useState } from "react";
// import api from "../api/api";

// export default function ProfileScreen() {
//   const [loading, setLoading] = useState(true);
//   const [user, setUser] = useState(null);
//   const [roleData, setRoleData] = useState(null);

//   const [name, setName] = useState("");
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");

//   const [userId,setUserId] = useState(localStorage.getItem("_id")); // 👈 GET ID HERE

//   const fetchProfile = async () => {
//     try {
//       const res = await api.post("/profile/me", { userId });

//       setUser(res.data.user);
//       setRoleData(res.data.roleData);
//       setName(res.data.user?.name || "");
//     } catch (err) {
//       alert("Failed to load profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     setUserId(localStorage.getItem("_id"))
//     if (!userId) {
//       alert("User not logged in");
//       return;
//     }
//     fetchProfile();
//   }, []);

//   const updateName = async () => {
//     try {
//       await api.put("/profile/basic", { userId, name });
//       alert("Name updated");
//       fetchProfile();
//     } catch {
//       alert("Failed to update name");
//     }
//   };

//   const updateSettings = async (payload) => {
//     try {
//       await api.put("/profile/settings", { userId, ...payload });
//       fetchProfile();
//     } catch {
//       alert("Failed to update settings");
//     }
//   };

//   const changePassword = async () => {
//     if (!oldPassword || !newPassword) return alert("Fill all password fields");

//     try {
//       await api.put("/profile/change-password", {
//         userId,
//         oldPassword,
//         newPassword,
//       });

//       setOldPassword("");
//       setNewPassword("");

//       alert("Password updated");
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed");
//     }
//   };

//   if (loading || !user) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <div className="animate-spin h-10 w-10 rounded-full border-4 border-blue-500 border-t-transparent" />
//       </div>
//     );
//   }

//   const isStudent = user.role === "student";

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white">
//       <h2 className="text-xl font-bold mt-6 mb-3">Basic Information</h2>

//       <label className="block mb-1">Name</label>
//       <input
//         className="w-full border rounded-lg p-2"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <label className="block mt-3 mb-1">Email</label>
//       <input
//         className="w-full border rounded-lg p-2 bg-gray-100"
//         value={user.email}
//         disabled
//       />

//       <button
//         className="bg-blue-600 text-white w-full py-2 rounded-lg mt-4 font-semibold"
//         onClick={updateName}
//       >
//         Update Name
//       </button>

//       {isStudent && (
//         <>
//           <h2 className="text-xl font-bold mt-8 mb-3">Preferences</h2>

//           <div className="flex justify-between items-center my-3">
//             <span>Push Notifications</span>
//             <input
//               type="checkbox"
//               checked={user.notifications?.enabled}
//               onChange={(e) =>
//                 updateSettings({
//                   notifications: {
//                     ...user.notifications,
//                     enabled: e.target.checked,
//                   },
//                 })
//               }
//             />
//           </div>

//           <label className="block mt-3 mb-1">Audio Language</label>
//           <select
//             className="border rounded-lg p-2 w-full"
//             value={user.audioPreferences?.language}
//             onChange={(e) =>
//               updateSettings({
//                 audioPreferences: {
//                   enabled: true,
//                   language: e.target.value,
//                 },
//               })
//             }
//           >
//             <option value="en">English</option>
//             <option value="te">తెలుగు</option>
//           </select>
//         </>
//       )}

//       <h2 className="text-xl font-bold mt-8 mb-3">Details</h2>

//       {user.role === "teacher" && roleData && (
//         <div>
//           <p>Qualification: {roleData.qualification}</p>
//           <p>Experience: {roleData.experience}</p>
//           <p>Subjects: {roleData.subjects?.join(", ")}</p>
//         </div>
//       )}

//       {user.role === "student" && roleData && (
//         <div>
//           <p>Roll No: {roleData.rollNumber}</p>
//           <p>Class ID: {roleData.classId}</p>
//           <p>Parent: {roleData.parentName}</p>
//         </div>
//       )}

//       {user.role === "staff" && roleData && (
//         <div>
//           <p>School: {roleData.schoolName}</p>
//           <p>Phone: {roleData.phone}</p>
//         </div>
//       )}

//       <h2 className="text-xl font-bold mt-8 mb-3">Change Password</h2>

//       <input
//         type="password"
//         placeholder="Old Password"
//         className="w-full border rounded-lg p-2 mb-2"
//         value={oldPassword}
//         onChange={(e) => setOldPassword(e.target.value)}
//       />

//       <input
//         type="password"
//         placeholder="New Password"
//         className="w-full border rounded-lg p-2"
//         value={newPassword}
//         onChange={(e) => setNewPassword(e.target.value)}
//       />

//       <button
//         className="bg-red-600 text-white w-full py-2 rounded-lg mt-4 font-semibold"
//         onClick={changePassword}
//       >
//         Update Password
//       </button>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import api from "../api/api";

export default function ProfileScreen() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [roleData, setRoleData] = useState(null);

  const [name, setName] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [userId,setUserId] = useState(localStorage.getItem("_id")); // 👈 GET ID HERE

  const fetchProfile = async () => {
    try {
      const res = await api.post("/profile/me", { userId });

      setUser(res.data.user);
      setRoleData(res.data.roleData);
      setName(res.data.user?.name || "");
    } catch (err) {
      alert("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setUserId(localStorage.getItem("_id"))
    if (!userId) {
      alert("User not logged in");
      return;
    }
    fetchProfile();
  }, []);

  const updateName = async () => {
    try {
      await api.put("/profile/basic", { userId, name });
      alert("Name updated");
      fetchProfile();
    } catch {
      alert("Failed to update name");
    }
  };

  const updateSettings = async (payload) => {
    try {
      await api.put("/profile/settings", { userId, ...payload });
      fetchProfile();
    } catch {
      alert("Failed to update settings");
    }
  };

  const changePassword = async () => {
    if (!oldPassword || !newPassword) return alert("Fill all password fields");

    try {
      await api.put("/profile/change-password", {
        userId,
        oldPassword,
        newPassword,
      });

      setOldPassword("");
      setNewPassword("");

      alert("Password updated");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  if (loading || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin h-10 w-10 rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  const isStudent = user.role === "student";

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white">
      <h2 className="text-xl font-bold mt-6 mb-3">Basic Information</h2>

      <label className="block mb-1">Name</label>
      <input
        className="w-full border rounded-lg p-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="block mt-3 mb-1">Email</label>
      <input
        className="w-full border rounded-lg p-2 bg-gray-100"
        value={user.email}
        disabled
      />

      <button
        className="bg-blue-600 text-white w-full py-2 rounded-lg mt-4 font-semibold"
        onClick={updateName}
      >
        Update Name
      </button>

      {isStudent && (
        <>
          <h2 className="text-xl font-bold mt-8 mb-3">Preferences</h2>

          <div className="flex justify-between items-center my-3">
            <span>Push Notifications</span>
            <input
              type="checkbox"
              checked={user.notifications?.enabled}
              onChange={(e) =>
                updateSettings({
                  notifications: {
                    ...user.notifications,
                    enabled: e.target.checked,
                  },
                })
              }
            />
          </div>

          <label className="block mt-3 mb-1">Audio Language</label>
          <select
            className="border rounded-lg p-2 w-full"
            value={user.audioPreferences?.language}
            onChange={(e) =>
              updateSettings({
                audioPreferences: {
                  enabled: true,
                  language: e.target.value,
                },
              })
            }
          >
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
          </select>
        </>
      )}

      <h2 className="text-xl font-bold mt-8 mb-3">Details</h2>

      {user.role === "teacher" && roleData && (
        <div>
          <p>Qualification: {roleData.qualification}</p>
          <p>Experience: {roleData.experience}</p>
          <p>Subjects: {roleData.subjects?.join(", ")}</p>
        </div>
      )}

      {user.role === "student" && roleData && (
        <div>
          <p>Roll No: {roleData.rollNumber}</p>
          <p>Class ID: {roleData.classId}</p>
          <p>Parent: {roleData.parentName}</p>
        </div>
      )}

      {user.role === "staff" && roleData && (
        <div>
          <p>School: {roleData.schoolName}</p>
          <p>Phone: {roleData.phone}</p>
        </div>
      )}

      <h2 className="text-xl font-bold mt-8 mb-3">Change Password</h2>

      <input
        type="password"
        placeholder="Old Password"
        className="w-full border rounded-lg p-2 mb-2"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="New Password"
        className="w-full border rounded-lg p-2"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />

      <button
        className="bg-red-600 text-white w-full py-2 rounded-lg mt-4 font-semibold"
        onClick={changePassword}
      >
        Update Password
      </button>
    </div>
  );
}
