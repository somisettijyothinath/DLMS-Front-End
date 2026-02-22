// src/services/catalogService.js
import axios from "axios";

const CATALOG_BASE = "http://localhost:8081/catalog/api/books";

export const getAllBooks = () => axios.get(CATALOG_BASE);
export const getBookCopies = (bookId) => axios.get(`${CATALOG_BASE}/${bookId}/copies`);
export const deleteBookCopy = (copyId) => axios.delete(`${CATALOG_BASE}/copy/${copyId}`);
export const updateCopyStatus = (copyId, status) =>
  axios.patch(`${CATALOG_BASE}/copies/${copyId}/status?status=${encodeURIComponent(status)}`);
