import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const fetchStocks = () => axios.get(`${API_URL}/stocks`);
export const addStock = (data) => axios.post(`${API_URL}/stocks`, data);
export const updateStock = (id, data) => axios.put(`${API_URL}/stocks/${id}`, data);
export const deleteStock = (id) => axios.delete(`${API_URL}/stocks/${id}`);

export const fetchBills = () => axios.get(`${API_URL}/bills`);
export const createBill = (data) => axios.post(`${API_URL}/bills`, data);

export const fetchSettings = () => axios.get(`${API_URL}/settings`);
export const updateSettings = (data) => axios.put(`${API_URL}/settings`, data);
