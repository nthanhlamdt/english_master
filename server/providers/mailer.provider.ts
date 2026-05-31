import { Resend } from 'resend'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import ErrorHandler from '../utils/ErrorHandler'

dotenv.config()

const DEFAULT_FROM = '"ActiveLearning" <no-reply@english-master.com>'

const getFromAddress = (override?: string) =>
  override || process.env.EMAIL_FROM || DEFAULT_FROM

const getMailConfig = () => {
  const port = Number(process.env.SMTP_PORT || 587)
  const secure = process.env.SMTP_SECURE === 'true' || port === 465
  const host = process.env.SMTP_HOST || ''
  const user = process.env.SMTP_USER || ''
  const pass = process.env.SMTP_PASS || ''
  const from = getFromAddress()

  return { host, port, secure, user, pass, from }
}

let transporter: nodemailer.Transporter | null = null
let resendClient: Resend | null = null

const getResendClient = () => {
  if (resendClient) return resendClient

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    throw new ErrorHandler('Dịch vụ email chưa được cấu hình', 503)
  }

  resendClient = new Resend(apiKey)
  return resendClient
}

const getTransporter = () => {
  if (transporter) return transporter

  const cfg = getMailConfig()
  if (!cfg.host || !cfg.user || !cfg.pass) {
    throw new ErrorHandler('Dịch vụ email chưa được cấu hình', 503)
  }

  transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    requireTLS: cfg.port === 587,
    auth: {
      user: cfg.user,
      pass: cfg.pass,
    },
    tls: {
      minVersion: 'TLSv1.2',
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

  return transporter
}

const useResend = () => Boolean(process.env.RESEND_API_KEY?.trim())

async function sendViaResend(options: {
  to: string
  subject: string
  html: string
  from?: string
}) {
  const { error } = await getResendClient().emails.send({
    from: getFromAddress(options.from),
    to: options.to,
    subject: options.subject,
    html: options.html,
  })

  if (error) {
    console.error('[Resend]', error)
    throw new ErrorHandler('Không thể gửi email lúc này', 503)
  }
}

async function sendViaSmtp(options: {
  to: string
  subject: string
  html: string
  from?: string
}) {
  const from = getFromAddress(options.from)
  const timeoutMs = 20_000

  const mailPromise = getTransporter().sendMail({
    from,
    to: options.to,
    subject: options.subject,
    html: options.html,
  })

  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new ErrorHandler('Gửi email bị timeout', 504)), timeoutMs)
  })

  await Promise.race([mailPromise, timeoutPromise])
}

export async function sendMail(options: {
  to: string
  subject: string
  html: string
  from?: string
}) {
  try {
    if (useResend()) {
      await sendViaResend(options)
      return
    }
    await sendViaSmtp(options)
  } catch (err: unknown) {
    if (err instanceof ErrorHandler) throw err
    console.error('[Mail]', err)
    throw new ErrorHandler('Không thể gửi email lúc này', 503)
  }
}

export default transporter
