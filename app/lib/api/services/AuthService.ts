import { client } from "../client";

export const register = (data: { name: string; email: string; password: string }) =>
    client.post('/api/register', { ...data, password_confirmation: data.password })
        .then(res => res.data);

export const login = async (data: { email: string; password: string }) => {
    await client.get("/sanctum/csrf-cookie");

    const res = await client.post("/login", data);

    return res.data;
}

export const verifyOtp = (data: { email: string; otp: string }) =>
    client.post('/api/verify-otp', data)
        .then(res => res.data);

export const resendOtp = (data: { email: string }) =>
    client.post('/api/resend-otp', data)
        .then(res => res.data);

export const forgotPassword = (data: { email: string }) =>
    client.post('/api/resend-otp/forgot-password', data)
        .then(res => res.data);

export const checkOtpForgotPassword = (data: { email: string; otp: string }) =>
    client.post('/api/check-otp/forgot-password', data)
        .then(res => res.data);

export const resetPassword = (data: { email: string; otp: string; password: string; password_confirmation: string }) =>
    client.post('/api/reset-password', data)
        .then(res => res.data);

export const getProfile = () =>
    client.get('/api/me')
        .then(res => res.data);

export const logout = () =>
    client.post('/logout')
        .then(res => res.data);
