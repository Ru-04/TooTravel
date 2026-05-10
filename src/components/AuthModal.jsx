import { useState } from 'react'

import {
  savePhoneUser,
  getPhoneUser,
} from '../firebase.js'

import './AuthModal.css'

export function AuthModal({
  onClose,
  onSuccess,
}) {

  const [accountType, setAccountType] =
    useState('customer')

  const [phone, setPhone] =
    useState('')

  const [otp, setOtp] =
    useState('')

  const [generatedOtp, setGeneratedOtp] =
    useState('')

  const [otpSent, setOtpSent] =
    useState(false)

  const [existingUser, setExistingUser] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')

  // SEND OTP
  const sendOtp = async () => {

    setError('')

    if (phone.length !== 10) {
      setError(
        'Enter valid mobile number',
      )
      return
    }

    try {

      setLoading(true)

      // CHECK CUSTOMER ACCOUNT
      const customerUser =
        await getPhoneUser(
          phone,
          'customer',
        )

      // CHECK VENDOR ACCOUNT
      const vendorUser =
        await getPhoneUser(
          phone,
          'vendor',
        )

      // =========================
      // CUSTOMER LOGIN
      // =========================
      if (
        accountType === 'customer'
      ) {

        // BLOCK VENDOR LOGIN
        if (
          vendorUser &&
          !customerUser
        ) {
          setError(
            'Vendor account detected. Please login from Vendor tab.',
          )

          return
        }

        if (customerUser) {
          setExistingUser(true)
        } else {
          setExistingUser(false)
        }
      }

      // =========================
      // VENDOR LOGIN
      // =========================
      if (
        accountType === 'vendor'
      ) {

        // ONLY DEMO VENDOR
        if (
          phone !== '9876543210'
        ) {
          setError(
            'Only demo vendor number is allowed',
          )

          return
        }

        // BLOCK CUSTOMER LOGIN
        if (
          customerUser &&
          !vendorUser
        ) {
          setError(
            'Customer account detected. Please login from User tab.',
          )

          return
        }

        if (vendorUser) {
          setExistingUser(true)
        } else {
          setExistingUser(false)
        }
      }

      // GENERATE OTP
      const randomOtp =
        Math.floor(
          100000 +
            Math.random() *
              900000,
        ).toString()

      setGeneratedOtp(randomOtp)

      setOtpSent(true)

    } catch (err) {

      console.error(err)

      setError(
        'Failed to send OTP',
      )

    } finally {

      setLoading(false)

    }
  }

  // VERIFY OTP
  const verifyOtpCode = async () => {

    setError('')

    if (otp !== generatedOtp) {
      setError('Invalid OTP')
      return
    }

    try {

      setLoading(true)

      let user =
        await getPhoneUser(
          phone,
          accountType,
        )

      // CREATE NEW ACCOUNT
      if (!user) {

        await savePhoneUser(
          phone,
          accountType,
        )

        user = {
          id:
            `${phone}-${accountType}`,

          phone,

          role: accountType,

          name:
            accountType ===
            'vendor'
              ? 'Demo Vendor'
              : 'Customer',
        }

        onSuccess({
          ...user,
          phone: phone,
          isNewUser: true,
        })

      } else {

        // LOGIN EXISTING USER
        onSuccess({
          id: user.id || `${phone}-${accountType}`,
          phone: phone, 
          role: accountType,
          name: user.name || (accountType === 'vendor' ? 'Demo Vendor' : 'Customer'),
          isNewUser: false,
        })
      }

      onClose()

    } catch (err) {

      console.error(err)

      setError(
        'Something went wrong',
      )

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="modal-overlay">

      <div className="auth-modal">

        {/* CLOSE BUTTON */}
        <button
          className="close-btn"
          onClick={onClose}
        >
          ×
        </button>

        {/* LEFT IMAGE */}
        <div className="modal-left">

          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200"
            alt=""
          />

        </div>

        {/* RIGHT SIDE */}
        <div className="modal-right">


          <h2 className="auth-title">
            Login or Signup
          </h2>

          <p className="auth-subtitle">
            Access premium travel services
          </p>

          {/* ACCOUNT TABS */}
          <div className="account-tabs">

            <button
              className={
                accountType ===
                'customer'
                  ? 'active-tab'
                  : ''
              }
              onClick={() => {

                setAccountType(
                  'customer',
                )

                setError('')
              }}
            >
              USER
            </button>

            <button
              className={
                accountType ===
                'vendor'
                  ? 'active-tab'
                  : ''
              }
              onClick={() => {

                setAccountType(
                  'vendor',
                )

                setError('')
              }}
            >
              VENDOR
            </button>

          </div>

          {/* DEMO VENDOR MESSAGE */}
          {accountType ===
            'vendor' && (
            <div className="demo-vendor-box">

              <p>
                Demo Vendor Login
              </p>

              <strong>
                9876543210
              </strong>

            </div>
          )}

          {/* PHONE SCREEN */}
          {!otpSent ? (
            <>

              <div className="phone-input">

                <span>
                  +91
                </span>

                <input
                  type="tel"
                  placeholder="Enter Mobile Number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value,
                    )
                  }
                />

              </div>

              <button
                className="modal-btn"
                onClick={sendOtp}
                disabled={loading}
              >
                {loading
                  ? 'Please Wait...'
                  : 'SEND OTP'}
              </button>

            </>
          ) : (
            <>

              {/* OTP BOX */}
              <div className="otp-box">

                {existingUser ? (
                  <>
                    Welcome Back
                  </>
                ) : (
                  <>
                    Creating New Account
                  </>
                )}

                <strong>
                  {generatedOtp}
                </strong>

              </div>

              {/* OTP INPUT */}
              <input
                className="otp-input"
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(
                    e.target.value,
                  )
                }
              />

              {/* VERIFY BUTTON */}
              <button
                className="modal-btn"
                onClick={
                  verifyOtpCode
                }
                disabled={loading}
              >
                {loading
                  ? 'Verifying...'
                  : 'VERIFY OTP'}
              </button>

              {/* RESEND */}
              <button
                className="resend-btn"
                onClick={sendOtp}
              >
                Resend OTP
              </button>

            </>
          )}

          {/* ERROR */}
          {error && (
            <div className="modal-error">
              {error}
            </div>
          )}

        </div>

      </div>

    </div>
  )
}