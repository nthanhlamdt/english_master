import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
import ErrorHandler from '../utils/ErrorHandler'

dotenv.config()

const getMailConfig = () => {
  const port = Number(process.env.SMTP_PORT || 587)
  const secure = process.env.SMTP_SECURE === 'true' || port === 465
  const host = process.env.SMTP_HOST || ''
  const user = process.env.SMTP_USER || ''
  const pass = process.env.SMTP_PASS || ''
  const from = process.env.EMAIL_FROM || '"ActiveLearning" <no-reply@english-master.com>'

  return { host, port, secure, user, pass, from }
}

let transporter: nodemailer.Transporter | null = null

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
      servername: cfg.host,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

  return transporter
}

export async function sendMail(options: {
  to: string
  subject: string
  html: string
  from?: string
}) {
  const cfg = getMailConfig()
  const from = options.from || cfg.from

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

  try {
    await Promise.race([mailPromise, timeoutPromise])
  } catch (err: any) {
    if (err instanceof ErrorHandler) throw err
    const code = typeof err?.code === 'string' && err.code.trim() ? err.code.trim() : ''
    const responseCode = typeof err?.responseCode === 'number' ? String(err.responseCode) : ''
    const hint = [code, responseCode].filter(Boolean).join(':')
    if (code || responseCode) {
      console.error('sendMail failed', { code, responseCode, message: err?.message })
      throw new ErrorHandler(`Không thể gửi email lúc này (${hint})`, 503)
    }
    console.error('sendMail failed', { message: err?.message })
    throw new ErrorHandler('Không thể gửi email lúc này', 503)
  }
}

export default transporter
