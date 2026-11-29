import vine from '@vinejs/vine'

const email = () => vine.string().email().maxLength(255)

export const loginValidator = vine.create({
  email: email(),
  password: vine.string(),
  rememberMe: vine.boolean().optional(),
})
