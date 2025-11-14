import React, { useState } from "react";
import { addPasien } from "../../_services/pasien";

export default function FormPasien() {
  const [form, setForm] = useState({
    nomor_rekam_medis: "",
    nama_lengkap: "",
    tanggal_lahir: "",
    jenis_kelamin: "",
    nomor_telepon: "",
    alamat: "",
    email: "",
    riwayat_alergi: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addPasien(form);

      alert("Data pasien berhasil ditambahkan!");
      window.location.href = "/dataPasien"; // redirect
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data pasien");
    }
  };

  return (
    <div className="p-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="nomor_rekam_medis"
          placeholder="Nomor Rekam Medis"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          name="nama_lengkap"
          placeholder="Nama Lengkap"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="date"
          name="tanggal_lahir"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <select
          name="jenis_kelamin"
          className="border p-2 w-full"
          onChange={handleChange}
        >
          <option value="">Pilih Jenis Kelamin</option>
          <option value="L">L</option>
          <option value="P">P</option>
        </select>

        <input
          name="nomor_telepon"
          placeholder="Nomor Telepon"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <textarea
          name="alamat"
          placeholder="Alamat"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <textarea
          name="riwayat_alergi"
          placeholder="Riwayat Alergi"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-[#b49b50] text-white px-4 py-2 rounded"
        >
          Upload
        </button>
      </form>
    </div>
  );
}
