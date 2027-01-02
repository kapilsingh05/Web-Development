const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/textapp1')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  imageurl: String,
});

module.exports = mongoose.model('user', userSchema); 