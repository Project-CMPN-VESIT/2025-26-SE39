import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, BookOpen, Activity, Users, Home, CheckCircle, Apple, Plus, Trash2 } from 'lucide-react';


const Donate = () => {
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState('one-time');
  const [fund, setFund] = useState('general');
  const [paymentStep, setPaymentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [inKindItems, setInKindItems] = useState([{ itemName: '', quantity: '', description: '' }]);
  const [userDetails, setUserDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    transactionId: '',
    paymentMethod: 'UPI/IMPS',
  });
  const [emailError, setEmailError] = useState('');
  const normalizedTransactionId = userDetails.transactionId.trim();
  const hasTransactionIdInput = normalizedTransactionId.length > 0;
  
  const isUpiImps = userDetails.paymentMethod === 'UPI/IMPS';
  const isTransactionIdValid = isUpiImps 
    ? /^\d{12}$/.test(normalizedTransactionId)
    : /^[a-zA-Z0-9]{16,22}$/.test(normalizedTransactionId);

  const transactionIdError =
    hasTransactionIdInput && !isTransactionIdValid
      ? isUpiImps 
        ? 'Please enter a valid 12-digit UPI/IMPS Transaction ID' 
        : 'Please enter a valid 16-to-22 character NEFT/RTGS Transaction ID'
      : '';

  const handleAmountChange = (amount) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setDonationAmount('custom');
  };

  const handleInKindItemChange = (index, field, value) => {
    const updatedItems = [...inKindItems];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setInKindItems(updatedItems);
  };

  const handleUserDetailsChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.id]: e.target.value });
  };

  const addInKindItem = () => {
    setInKindItems([...inKindItems, { itemName: '', quantity: '', description: '' }]);
  };

  const removeInKindItem = (index) => {
    if (inKindItems.length > 1) {
      const updatedItems = inKindItems.filter((_, i) => i !== index);
      setInKindItems(updatedItems);
    }
  };

  const sendConfirmationEmail = async (donationRecord: any) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${API_URL}/api/submit-donation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(donationRecord)
      });
      const data = await response.json();
      if (response.ok && data.success) {
        console.log('Donation successfully logged and email dispatched.');
        setEmailError('');
        setIsComplete(true);
      } else {
        throw new Error(data.message || 'Server error');
      }
    } catch (error) {
      console.error('Failed to submit donation:', error);
      setEmailError('Failed to process donation safely. Please contact support.');
    }
  };

  const handleNextStep = () => {
    if (donationType === 'one-time' && paymentStep === 1) {
      if (!donationAmount) {
        alert('Please select or enter a donation amount.');
        return;
      }
      setPaymentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (donationType === 'monthly' && paymentStep === 1) {
      // Validate personal details for in-kind donations
      if (!userDetails.firstName.trim()) {
        alert('Please provide your first name.');
        return;
      }
      if (!userDetails.lastName.trim()) {
        alert('Please provide your last name.');
        return;
      }
      if (!userDetails.email.trim()) {
        alert('Please provide your email address.');
        return;
      }
      if (!userDetails.phone.trim()) {
        alert('Please provide your phone number.');
        return;
      }
      if (!userDetails.address.trim()) {
        alert('Please provide your address.');
        return;
      }

      const hasInvalidItem = inKindItems.some(item => !item.itemName || !item.quantity);
      if (hasInvalidItem) {
        alert('Please fill in all required fields (Item Name and Quantity) for each in-kind donation item.');
        return;
      }

      const donationRecord = {
        type: 'in-kind',
        items: inKindItems,
        firstName: userDetails.firstName,
        lastName: userDetails.lastName,
        email: userDetails.email,
        phone: userDetails.phone,
        address: userDetails.address,
        timestamp: new Date().toISOString(),
      };
      console.log('Submitting in-kind donation to server...');
      sendConfirmationEmail(donationRecord);
    }
  };

  const confirmDonation = () => {
    // Validate mandatory fields
    if (!userDetails.phone) {
      alert('Please provide your phone number.');
      return;
    }
    if (!userDetails.transactionId) {
      alert('Please provide the Transaction ID.');
      return;
    }
    if (!isTransactionIdValid) {
      alert(isUpiImps 
        ? 'Please enter a valid 12-digit UPI/IMPS Transaction ID.' 
        : 'Please enter a valid 16-to-22 character NEFT/RTGS Transaction ID.');
      return;
    }

    const amount = donationAmount === 'custom' ? parseInt(customAmount) : parseInt(donationAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid donation amount.');
      return;
    }

    const donationRecord = {
      type: 'monetary',
      amount: amount,
      fund: fundOptions.find(option => option.id === fund)?.name || fund,
      phone: userDetails.phone,
      transactionId: normalizedTransactionId,
      paymentMethod: userDetails.paymentMethod,
      firstName: userDetails.firstName || 'Anonymous',
      lastName: userDetails.lastName || '',
      email: userDetails.email || 'N/A',
      address: userDetails.address || '',
      timestamp: new Date().toISOString(),
    };

    console.log('Sending donation securely to server...');
    sendConfirmationEmail(donationRecord);
  };

  const handleReset = () => {
    setPaymentStep(1);
    setDonationAmount('');
    setCustomAmount('');
    setDonationType('one-time');
    setFund('general');
    setInKindItems([{ itemName: '', quantity: '', description: '' }]);
    setUserDetails({ firstName: '', lastName: '', email: '', phone: '', address: '', transactionId: '', paymentMethod: 'UPI/IMPS' });
    setIsComplete(false);
    setEmailError('');
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const fundOptions = [
    { id: 'general', name: 'General Fund', icon: <Heart className="h-6 w-6" />, description: 'Support all our initiatives based on current needs' },
    { id: 'Vidyadaan', name: 'Vidyadaan', icon: <BookOpen className="h-6 w-6" />, description: 'Help children access quality education and resources' },
    { id: 'Jeevan Daan', name: 'Jeevan Daan', icon: <Activity className="h-6 w-6" />, description: 'Provide medical services to underserved communities' },
    { id: 'women', name: 'Women Empowerment', icon: <Users className="h-6 w-6" />, description: 'Support women through skills training and resources' },
    { id: 'Anndaan', name: 'Anndaan', icon: <Apple className="h-6 w-6" />, description: 'Help us fight hunger by feeding underserved communities daily' },
    { id: 'rural', name: 'Rural Development', icon: <Home className="h-6 w-6" />, description: 'Help build infrastructure in rural communities' }
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-500 to-secondary-700 z-0"></div>

        <div className="container-custom relative z-10 text-center">
          <motion.h1
            className="text-white mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {isComplete ? 'Thank You!' : 'Make a Donation'}
          </motion.h1>

          <motion.p
            className="text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {isComplete
              ? 'Your generosity makes our work possible.'
              : 'Your contribution helps us create lasting change in communities across India.'
            }
          </motion.p>
        </div>
      </div>

      {/* Donation Form */}
      <section className="section bg-white">
        <div className="container-custom">
          {isComplete ? (
            <motion.div
              className="max-w-2xl mx-auto text-center bg-neutral-50 p-10 rounded-lg shadow-sm"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="mb-6 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
              </div>

              <h2 className="text-2xl font-semibold mb-4">Thank You for Your Donation!</h2>
              <p className="text-neutral-700 mb-6">
                Your generosity will help us continue our work in creating sustainable change in communities across India.
                {donationType === 'one-time' && userDetails.email ? ' A receipt has been sent to your email address.' : ''}
              </p>

              {emailError && (
                <p className="text-red-600 mb-4">{emailError}</p>
              )}

              <div className="bg-white p-6 rounded-lg border border-neutral-200 mb-8">
                <div className="flex justify-between mb-2">
                  <span className="text-neutral-600">Donor Name:</span>
                  <span className="font-semibold">
                    {userDetails.firstName} {userDetails.lastName}
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-neutral-600">Email:</span>
                  <span className="font-semibold">{userDetails.email}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-neutral-600">Phone:</span>
                  <span className="font-semibold">{userDetails.phone}</span>
                </div>
                {userDetails.address && (
                  <div className="flex justify-between mb-2">
                    <span className="text-neutral-600">Address:</span>
                    <span className="font-semibold">{userDetails.address}</span>
                  </div>
                )}

                {donationType === 'one-time' ? (
                  <>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-600">Donation Amount:</span>
                      <span className="font-semibold">
                        ₹{donationAmount === 'custom' ? customAmount : donationAmount}
                      </span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-600">Donation Type:</span>
                      <span className="font-semibold capitalize">Monetary</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-600">Payment Method:</span>
                      <span className="font-semibold">{userDetails.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-600">Transaction ID:</span>
                      <span className="font-semibold">{userDetails.transactionId.trim()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600">Fund:</span>
                      <span className="font-semibold capitalize">
                        {fundOptions.find(option => option.id === fund)?.name || fund}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-600">Donation Type:</span>
                      <span className="font-semibold capitalize">In-Kind</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-600">Items Donated:</span>
                      <div className="text-right">
                        {inKindItems.map((item, idx) => (
                          <div key={idx} className="font-semibold">
                            {item.quantity} x {item.itemName}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={handleReset}
                  className="btn btn-primary px-8"
                >
                  Make Another Donation
                </button>
                <a href="/" className="btn btn-outline px-8">
                  Return to Home
                </a>
              </div>
            </motion.div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {/* Progress Bar (only for monetary donations) */}
              {donationType === 'one-time' && (
                <div className="mb-10">
                  <div className="flex justify-between mb-2">
                    <span className={`font-medium ${paymentStep >= 1 ? 'text-primary-600' : 'text-neutral-500'}`}>
                      Donation Details
                    </span>
                    <span className={`font-medium ${paymentStep >= 2 ? 'text-primary-600' : 'text-neutral-500'}`}>
                      Payment Information
                    </span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full">
                    <div
                      className="h-full bg-primary-500 rounded-full transition-all duration-300"
                      style={{ width: `${(paymentStep / 2) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Step 1: Donation Details */}
              {paymentStep === 1 && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeIn}
                >
                  <h2 className="text-2xl font-semibold mb-8 text-center">Choose Your Donation</h2>

                  {/* Donation Type */}
                  <div className="mb-8">
                    <h3 className="text-lg font-medium mb-4">Donation Type</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        className={`p-4 rounded-lg border text-center transition-colors ${donationType === 'one-time'
                            ? 'bg-primary-50 border-primary-500 text-primary-600'
                            : 'border-neutral-300 hover:border-primary-300 hover:bg-primary-50'
                          }`}
                        onClick={() => setDonationType('one-time')}
                      >
                        Monetary Donation
                      </button>
                      <button
                        type="button"
                        className={`p-4 rounded-lg border text-center transition-colors ${donationType === 'monthly'
                            ? 'bg-primary-50 border-primary-500 text-primary-600'
                            : 'border-neutral-300 hover:border-primary-300 hover:bg-primary-50'
                          }`}
                        onClick={() => setDonationType('monthly')}
                      >
                        In-Kind Donation
                      </button>
                    </div>
                  </div>

                  {/* Amount Selection (only for monetary donations) */}
                  {donationType === 'one-time' && (
                    <div className="mb-8">
                      <h3 className="text-lg font-medium mb-4">Select Amount</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {['500', '1000', '2500', '5000'].map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            className={`p-4 rounded-lg border text-center transition-colors ${donationAmount === amount
                                ? 'bg-primary-50 border-primary-500 text-primary-600'
                                : 'border-neutral-300 hover:border-primary-300 hover:bg-primary-50'
                              }`}
                            onClick={() => handleAmountChange(amount)}
                          >
                            ₹{amount}
                          </button>
                        ))}
                      </div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <span className="text-neutral-500">₹</span>
                        </div>
                        <input
                          type="text"
                          placeholder="Enter custom amount"
                          value={customAmount}
                          onChange={handleCustomAmountChange}
                          className={`w-full pl-8 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors ${donationAmount === 'custom'
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-neutral-300'
                            }`}
                        />
                      </div>
                    </div>
                  )}

                  {/* Personal Details for In-Kind Donations */}
                  {donationType === 'monthly' && (
                    <div className="mb-8">
                      <h3 className="text-lg font-medium mb-4">Personal Details</h3>
                      <div className="bg-neutral-white p-6 rounded-lg border border-neutral-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-1">
                              First Name *
                            </label>
                            <input
                              type="text"
                              id="firstName"
                              value={userDetails.firstName}
                              onChange={handleUserDetailsChange}
                              required
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-neutral-700 mb-1">
                              Last Name *
                            </label>
                            <input
                              type="text"
                              id="lastName"
                              value={userDetails.lastName}
                              onChange={handleUserDetailsChange}
                              required
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              id="email"
                              value={userDetails.email}
                              onChange={handleUserDetailsChange}
                              required
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1">
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              value={userDetails.phone}
                              onChange={handleUserDetailsChange}
                              required
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div className="mt-4">
                          <label htmlFor="address" className="block text-sm font-medium text-neutral-700 mb-1">
                            Address *
                          </label>
                          <textarea
                            id="address"
                            value={userDetails.address}
                            onChange={handleUserDetailsChange}
                            required
                            rows={3}
                            className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            placeholder="Enter your complete address"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* In-Kind Donation Form (only for in-kind donations) */}
                  {donationType === 'monthly' && (
                    <div className="mb-8">
                      <h3 className="text-lg font-medium mb-4">In-Kind Donation Details</h3>
                      {inKindItems.map((item, index) => (
                        <div key={index} className="mb-6 p-4 border border-neutral-200 rounded-lg">
                          <div className="flex justify-between items-center mb-4">
                            <h4 className="text-md font-medium">Item #{index + 1}</h4>
                            {inKindItems.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeInKindItem(index)}
                                className="text-red-500 hover:text-red-600"
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor={`itemName-${index}`} className="block text-sm font-medium text-neutral-700 mb-1">
                                Item Name *
                              </label>
                              <input
                                type="text"
                                id={`itemName-${index}`}
                                value={item.itemName}
                                onChange={(e) => handleInKindItemChange(index, 'itemName', e.target.value)}
                                className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                required
                              />
                            </div>
                            <div>
                              <label htmlFor={`quantity-${index}`} className="block text-sm font-medium text-neutral-700 mb-1">
                                Quantity *
                              </label>
                              <input
                                type="number"
                                id={`quantity-${index}`}
                                value={item.quantity}
                                onChange={(e) => handleInKindItemChange(index, 'quantity', e.target.value)}
                                className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                                min="1"
                                required
                              />
                            </div>
                          </div>
                          <div className="mt-4">
                            <label htmlFor={`description-${index}`} className="block text-sm font-medium text-neutral-700 mb-1">
                              Description (Optional)
                            </label>
                            <textarea
                              id={`description-${index}`}
                              value={item.description}
                              onChange={(e) => handleInKindItemChange(index, 'description', e.target.value)}
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                              rows={3}
                            />
                          </div>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={addInKindItem}
                        className="flex items-center text-primary-600 hover:text-primary-700"
                      >
                        <Plus className="h-5 w-5 mr-1" />
                        Add Another Item
                      </button>
                    </div>
                  )}

                  {/* Donation Fund (only for monetary donations) */}
                  {donationType === 'one-time' && (
                    <div className="mb-8">
                      <h3 className="text-lg font-medium mb-4">Select Fund</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {fundOptions.map((option) => (
                          <button
                            key={option.id}
                            type="button"
                            className={`p-4 rounded-lg border flex items-start transition-colors ${fund === option.id
                                ? 'bg-primary-50 border-primary-500 text-primary-600'
                                : 'border-neutral-300 hover:border-primary-300 hover:bg-primary-50'
                              }`}
                            onClick={() => setFund(option.id)}
                          >
                            <span className={`mr-3 ${fund === option.id ? 'text-primary-500' : 'text-neutral-500'}`}>
                              {option.icon}
                            </span>
                            <div className="text-left">
                              <div className="font-medium">{option.name}</div>
                              <div className="text-sm text-neutral-600">{option.description}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleNextStep}
                      disabled={donationType === 'one-time' && !donationAmount}
                      className={`btn btn-primary px-10 py-3 ${donationType === 'one-time' && !donationAmount ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {donationType === 'one-time' ? 'Continue to Payment' : 'Submit In-Kind Donation'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Payment Information (only for monetary donations) */}
              {paymentStep === 2 && donationType === 'one-time' && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeIn}
                >
                  <div className="flex items-center justify-between mb-8">
                    <button
                      type="button"
                      onClick={() => setPaymentStep(1)}
                      className="text-primary-600 hover:text-primary-700 flex items-center"
                    >
                      <svg className="w-5 h-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Back
                    </button>

                    <div className="bg-primary-50 px-4 py-2 rounded-lg text-primary-700 text-sm font-medium">
                      {donationType === 'monthly' ? 'Monthly' : 'One-time'} donation of ₹
                      {donationAmount === 'custom' ? customAmount : donationAmount}
                    </div>
                  </div>

                  <h2 className="text-2xl font-semibold mb-8 text-center">Payment Information</h2>

                  <div className="bg-white p-6 rounded-lg border border-neutral-200 mb-8">
                    {/* Payment Form */}
                    <form className="space-y-4">
                      <div className="mb-4">
                        <h3 className="text-lg font-medium mb-4">Personal Details</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-1">
                              First Name
                            </label>
                            <input
                              type="text"
                              id="firstName"
                              value={userDetails.firstName}
                              onChange={handleUserDetailsChange}
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-neutral-700 mb-1">
                              Last Name
                            </label>
                            <input
                              type="text"
                              id="lastName"
                              value={userDetails.lastName}
                              onChange={handleUserDetailsChange}
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                              Email Address
                            </label>
                            <input
                              type="email"
                              id="email"
                              value={userDetails.email}
                              onChange={handleUserDetailsChange}
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1">
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              value={userDetails.phone}
                              onChange={handleUserDetailsChange}
                              required
                              className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                            />
                          </div>
                        </div>
                      </div>
                    </form>

                    {/* Centered Image with Header and Transaction ID */}
                    <div className="mt-8 text-center">
                      <h2 className="text-2xl font-semibold mb-4">Payment Confirmation</h2>
                      <img
                        src="/Ngo Images/Donate now.webp"
                        alt="Payment QR Code"
                        className="w-full max-w-md mx-auto h-auto object-contain rounded-lg shadow-md mb-4"
                      />
                      <div className="max-w-md mx-auto">
                        <label htmlFor="paymentMethod" className="block text-sm font-medium text-neutral-700 mb-1 mt-4">
                          Payment Method *
                        </label>
                        <select
                          id="paymentMethod"
                          value={userDetails.paymentMethod}
                          onChange={handleUserDetailsChange}
                          className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors mb-4"
                        >
                          <option value="UPI/IMPS">UPI / IMPS</option>
                          <option value="NEFT/RTGS">NEFT / RTGS</option>
                        </select>

                        <label htmlFor="transactionId" className="block text-sm font-medium text-neutral-700 mb-1">
                          Transaction ID *
                        </label>
                        <input
                          type="text"
                          id="transactionId"
                          value={userDetails.transactionId}
                          onChange={handleUserDetailsChange}
                          required
                          inputMode={userDetails.paymentMethod === 'UPI/IMPS' ? "numeric" : "text"}
                          pattern={userDetails.paymentMethod === 'UPI/IMPS' ? "\\d{12}" : "[a-zA-Z0-9]{16,22}"}
                          className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
                          placeholder={userDetails.paymentMethod === 'UPI/IMPS' ? "Enter 12-digit UPI/IMPS ID" : "Enter 16-22 character NEFT/RTGS ID"}
                        />
                        {transactionIdError && (
                          <p className="mt-2 text-left text-sm text-red-500">{transactionIdError}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={confirmDonation}
                      disabled={hasTransactionIdInput && !isTransactionIdValid}
                      className={`btn px-10 py-3 ${
                        hasTransactionIdInput && !isTransactionIdValid
                          ? 'bg-primary-300 text-white cursor-not-allowed'
                          : 'btn-primary'
                      }`}
                    >
                      Confirm Donation
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Impact Section */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="mb-4">Your Donation Makes a Difference</h2>
            <p className="text-neutral-600 text-lg">
              See how your contribution creates real impact in communities across India.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Provides Educational Supplies',
                description: 'School supplies and learning materials for 5 children for a month',
                image: 'Ngo Images/Vidyadaan.webp',
              },
              {
                title: 'Provide food',
                description: 'Provide food to the people who need it the most',
                image: 'Ngo Images/food distribution.webp',
              },
              {
                title: 'Empowers Women',
                description: 'Provide entrepreneurship support for 2 women',
                image: 'Ngo Images/Women empowerment.webp',
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="card overflow-hidden"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeIn}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="text-xl font-bold text-secondary-500 mb-2">{ }</div>
                  <h3 className="text-lg font-medium mb-2">{item.title}</h3>
                  <p className="text-neutral-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Donate;
