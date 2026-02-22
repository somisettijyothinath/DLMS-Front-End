import axios from "axios";

const LOAN_BASE = "http://localhost:8084/loan/api";

export const issueLoan = (userId, bookId, copyId) => {
  return axios.post(`${LOAN_BASE}/loans/issue`, {
    userId: Number(userId),
    bookId: Number(bookId),
    copyId: Number(copyId)
  });
};

export const getAllLoans = (page = 0, size = 5) => {
  return axios.get(`${LOAN_BASE}/getAllLoans?page=${page}&size=${size}`);
};

export const returnLoan = (loanId) => {
  return axios.put(`${LOAN_BASE}/loans/return/${loanId}`);
};

