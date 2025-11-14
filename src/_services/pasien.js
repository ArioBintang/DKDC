import { API } from "../_api";

export const addPasien = async (payload) => {
  const { data } = await API.post("/pasien", payload, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
    },
  });

  return data.data;
};

export const getPasien = async () => {
  const { data } = await API.get("/pasien", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
    },
  });

  return data.data;
};
