"use client";
import React, { createContext, useContext, useState } from "react";

const initialUsers = [
  { id: 1, nama: "Bambang Susanto", email: "bambang.s@diy.go.id", peran: "ADMIN DINAS", wilayah: "DIY (Pusat)", status: "Aktif" },
  { id: 2, nama: "Siti Wahyuni", email: "siti.wahyuni@petugas.id", peran: "PETUGAS LAPANGAN", wilayah: "Sleman", status: "Aktif" },
];

interface DataContextType {
  users: any[];
  addUser: (user: any) => void;
  editUser: (id: number, updatedUser: any) => void;
  deleteUser: (id: number) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [users, setUsers] = useState(initialUsers);

  const addUser = (user: any) => setUsers([...users, { ...user, id: Date.now() }]);
  
  // Fitur Edit Baru
  const editUser = (id: number, updatedUser: any) => {
    setUsers(users.map(u => u.id === id ? { ...updatedUser, id } : u));
  };

  const deleteUser = (id: number) => setUsers(users.filter(u => u.id !== id));

  return <DataContext.Provider value={{ users, addUser, editUser, deleteUser }}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
};