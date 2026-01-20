const jwt = require('jsonwebtoken')
const axios = require('axios')



const logon = async (req, res) => {
  const { username, password } = req.body
  
  if (!username || !password) {
    res.status(400).json({ msg: 'Provide email and password' });
    throw new Error('Bad Request')
  }

  const id = Math.floor(Math.random() * 100)

  const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
    expiresIn: '24h',
  })

  res.status(200).json({ msg: 'user created', token })
}

const hello = async (req, res) => {
  const dogData = await axios.get('https://dog.ceo/api/breeds/image/random')

  res.status(200).json({
    msg: `Hello, ${req.user.username}`,
    secret: `Secret key: ${Math.random().toString(36).toUpperCase()}`,
    dog: dogData.data.message
  })
}

module.exports = {
  logon,
  hello,
}
