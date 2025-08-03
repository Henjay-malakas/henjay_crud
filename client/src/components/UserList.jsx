import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/3b_crud/users');
      setUsers(res.data);
    } catch (err) {
        console.log("Error")
      console.error("Failed to fetch users", err);
    }
  }


  useEffect(() => {
    fetchUsers();
  })


  const deleteUser = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/3b_crud/users/${id}`);
      alert(res.data.message);
      fetchUsers();
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  const updateUser = async () => {
    try {
      await axios.put(`http://localhost:5000/3b_crud/users/${editUser.id}`, editUser);
      alert("Updated successfully");
      setEditUser(null);
      fetchUsers();
    } catch (err) {
      alert("Failed to update user");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {editUser?.id === user.id ? (
              <>
                <input
                  value={editUser.name}
                  onChange={e => setEditUser({ ...editUser, name: e.target.value })}
                />
                <input
                  value={editUser.email}
                  onChange={e => setEditUser({ ...editUser, email: e.target.value })}
                />
                <button onClick={updateUser}>Save</button>
                <button onClick={() => setEditUser(null)}>Cancel</button>
              </>
            ) : (
              <>
                {user.name} ({user.email}){' '}
                <button onClick={() => setEditUser(user)}>Update</button>{' '}
                <button onClick={() => deleteUser(user.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
