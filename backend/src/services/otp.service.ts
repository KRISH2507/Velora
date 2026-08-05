import prisma from '../prisma/client';
import axios from 'axios';

const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY;

const OTP_EXPIRY_SECONDS = 59;
const MAX_OTP_ATTEMPTS = 4;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes

/**
 * Generates a 6-digit OTP code
 */
function generateOtpCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Sends OTP email via EmailJS REST API
 */
async function sendOtpEmail(email: string, otp: string): Promise<void> {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    throw new Error('EmailJS configuration missing. Check environment variables.');
  }

  const emailData = {
    service_id: EMAILJS_SERVICE_ID,
    template_id: EMAILJS_TEMPLATE_ID,
    user_id: EMAILJS_PUBLIC_KEY,
    template_params: {
      otp,
      to_email: email,
    },
  };

  try {
    const response = await axios.post('https://api.emailjs.com/api/v1.0/email/send', emailData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.status !== 200) {
      throw new Error(`EmailJS API returned status ${response.status}`);
    }
  } catch (error: any) {
    console.error('Failed to send OTP email:', error.message);
    throw new Error('Failed to send OTP email. Please try again.');
  }
}

/**
 * Generates OTP, stores it with 59-second expiry, and sends via EmailJS
 */
export async function generateOtp(email: string): Promise<void> {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new Error('User not found');
  }

  // Check if user is locked out
  if (user.otpLockedUntil && user.otpLockedUntil > new Date()) {
    const remainingSeconds = Math.ceil((user.otpLockedUntil.getTime() - Date.now()) / 1000);
    throw new Error(`Too many failed attempts. Try again in ${remainingSeconds} seconds.`);
  }

  // Generate OTP and set expiry
  const otpCode = generateOtpCode();
  const otpExpiresAt = new Date(Date.now() + OTP_EXPIRY_SECONDS * 1000);

  // Update user with new OTP
  await prisma.user.update({
    where: { email },
    data: {
      otpCode,
      otpExpiresAt,
      otpAttempts: 0, // Reset attempts on new OTP generation
      otpLockedUntil: null, // Clear lockout if any
    },
  });

  // Send OTP via EmailJS
  await sendOtpEmail(email, otpCode);
}

/**
 * Verifies OTP, handles attempts/lockout, resets on success
 */
export async function verifyOtp(email: string, code: string): Promise<boolean> {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new Error('User not found');
  }

  // Check lockout
  if (user.otpLockedUntil && user.otpLockedUntil > new Date()) {
    const remainingSeconds = Math.ceil((user.otpLockedUntil.getTime() - Date.now()) / 1000);
    throw new Error(`Account locked. Try again in ${remainingSeconds} seconds.`);
  }

  // Check if OTP exists and hasn't expired
  if (!user.otpCode || !user.otpExpiresAt) {
    throw new Error('No OTP found. Please request a new one.');
  }

  if (user.otpExpiresAt < new Date()) {
    throw new Error('OTP has expired. Please request a new one.');
  }

  // Check if OTP matches
  if (user.otpCode !== code) {
    const newAttempts = user.otpAttempts + 1;

    // Lock account after MAX_OTP_ATTEMPTS failed attempts
    if (newAttempts >= MAX_OTP_ATTEMPTS) {
      const lockUntil = new Date(Date.now() + LOCKOUT_DURATION_MS);
      await prisma.user.update({
        where: { email },
        data: {
          otpAttempts: newAttempts,
          otpLockedUntil: lockUntil,
        },
      });
      throw new Error('Too many failed attempts. Account locked for 5 minutes.');
    }

    // Increment attempts
    await prisma.user.update({
      where: { email },
      data: { otpAttempts: newAttempts },
    });

    const remainingAttempts = MAX_OTP_ATTEMPTS - newAttempts;
    throw new Error(`Invalid OTP. ${remainingAttempts} attempt(s) remaining.`);
  }

  // OTP is valid - reset OTP fields
  await prisma.user.update({
    where: { email },
    data: {
      otpCode: null,
      otpExpiresAt: null,
      otpAttempts: 0,
      otpLockedUntil: null,
    },
  });

  return true;
}
