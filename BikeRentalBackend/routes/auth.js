
// const express = require('express');
// const axios = require('axios');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');
// const router = express.Router();

// router.post('/send-otp', async (req, res) => {
//   const { phone } = req.body;

//   if (!phone) return res.status(400).json({ error: 'Phone no required' });

//   try {
//     const response = await axios.get(
//       `https://2factor.in/API/V1/${process.env.TWOFACTOR_API_KEY}/SMS/${phone}/AUTOGEN`,
//     );

//     if (response.data.Status !== 'Success') {
//       return res.status(500).json({ error: 'Failed to send OTP' });
//     }

//     res.json({ sessionId: response.data.Details });
//   } catch (err) {
//     res.status(500).json({ error: 'Server Error' });
//   }
// });

// router.post('/verify-otp', async (req, res) => {
//   const { sessionId, otp, phone } = req.body;

//   if (!sessionId || !otp || !phone)
//     return res.status(400).json({ error: 'Missing fields' });

//   try {
//     const response = await axios.get(
//       `https://2factor.in/API/V1/${process.env.TWOFACTOR_API_KEY}/SMS/VERIFY/${sessionId}/${otp}`
//     );

//     if (response.data.Status !== 'Success'){
//         return res.status(400).json({error:"Invaild OTP"});
//     }

//     let user = await User.findOne({phone});
//     if (!user){
//         user = new User({phone});
//         await user.save();
//     }

//     const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {
//         expressIn: '7d'
//     });
//     res.json({
//         token,
//         user: {phone: user.phone, firstName: user.firstName, email: user.email},
//     });
//     // res.json(response.data);
//   } catch (err) {
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// module.exports = router;


const express = require('express');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

router.post('/send-otp', async (req, res) => {
  const { phone } = req.body;

  if (!phone) return res.status(400).json({ error: 'Phone no required' });

  try {
    const response = await axios.get(
      `https://2factor.in/API/V1/${process.env.TWOFACTOR_API_KEY}/SMS/${phone}/AUTOGEN`,
    );

    if (response.data.Status !== 'Success') {
      return res.status(500).json({ error: 'Failed to send OTP' });
    }

    res.json({ sessionId: response.data.Details });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

router.post('/verify-otp', async (req, res) => {
  const { sessionId, otp, phone } = req.body;

  if (!sessionId || !otp || !phone)
    return res.status(400).json({ error: 'Missing fields' });

  try {
    const response = await axios.get(
      `https://2factor.in/API/V1/${process.env.TWOFACTOR_API_KEY}/SMS/VERIFY/${sessionId}/${otp}`
    );

    if (response.data.Status !== 'Success') {
      return res.status(400).json({ error: "Invalid OTP" });
    }

    let user = await User.findOne({ phone });
    if (!user) {
      user = new User({ phone });
      await user.save();
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }    // << FIXED
    );

    res.json({
      token,
      user: {
        phone: user.phone,
        firstName: user.firstName,
        email: user.email
      },
    });

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
