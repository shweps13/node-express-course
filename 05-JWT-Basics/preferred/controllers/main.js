const jwt = require('jsonwebtoken')

const logon = async (req, res) => {
  const { username, password } = req.body
  console.log(username)
  console.log(password)
  if (!username || !password) {
    throw new Error('Please provide email and password')
  }

  const id = Math.floor(Math.random() * 100)

  const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
    expiresIn: '24h',
  })

  res.status(200).json({ msg: 'user created', token })
}

const hello = async (req, res) => {
  res.status(200).json({
    msg: `Hello, ${req.user.username}`,
    secret: `Secret data!!!`,
  })
}

module.exports = {
  logon,
  hello,
}
