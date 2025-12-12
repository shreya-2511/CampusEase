const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from .env
dotenv.config({ path: path.join(__dirname, '.env') });

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');

    // Import User model
    const User = require('./models/User');

    // Set user ID and new password here
    const idNumber = '23JE0926';
    const newPassword = 'Test@123'; // New password

    // Find user
    const user = await User.findOne({ idNumber });
    if (!user) {
      console.log('❌ User not found');
      process.exit(1);
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    user.password = hashedPassword;
    await user.save();

    console.log('✅ Password reset successfully');
    console.log(`ID Number: ${idNumber}`);
    console.log(`New Password: ${newPassword}`);
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });

resetPassword();
