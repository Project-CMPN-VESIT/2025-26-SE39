import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Calendar, MapPin, Phone, User, Home, Book, X } from 'lucide-react';
import { indianColleges } from '../utils/indianColleges';

const UPI_TRANSACTION_ID_REGEX = /^\d{12}$/;

const JoinUs = () => {
  const [formType, setFormType] = useState('intern');
  const [formData, setFormData] = useState({
    name: '',
    collegeName: '',
    collegeAddress: '',
    contactNumber: '',
    dateOfBirth: '',
    gender: '',
    residentialAddress: '',
    presentEducation: '',
    startDate: '',
    endDate: '',
    aadharNumber: '',
    preferredActivity: '',
    TransactionID: '',
  });
  const [errors, setErrors] = useState({});
  const [selectedImage, setSelectedImage] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
  const [isOtherCollege, setIsOtherCollege] = useState(false);

  const filteredColleges = indianColleges.filter((college) =>
    college.toLowerCase().includes(formData.collegeName.toLowerCase())
  );

  const sortedColleges = [...filteredColleges].sort((a, b) => {
    const aLower = a.toLowerCase();
    const bLower = b.toLowerCase();
    const query = formData.collegeName.toLowerCase();
    
    // Sort items that start with query higher
    const aStarts = aLower.startsWith(query) ? -1 : 1;
    const bStarts = bLower.startsWith(query) ? -1 : 1;
    
    if (aStarts !== bStarts) return aStarts - bStarts;
    return aLower.localeCompare(bLower); // alphabetical fallback
  });

  const normalizedTransactionId = formData.TransactionID.trim();
  const hasTransactionIdInput = normalizedTransactionId.length > 0;
  const isTransactionIdValid = UPI_TRANSACTION_ID_REGEX.test(normalizedTransactionId);
  const transactionIdError =
    errors.TransactionID ||
    (hasTransactionIdInput && !isTransactionIdValid
      ? 'Please enter a valid 12-digit UPI Transaction ID'
      : '');
  const isSubmitDisabled =
    submissionStatus === 'loading' || (hasTransactionIdInput && !isTransactionIdValid);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const handleToggle = (type: string) => {
    setFormType(type);
    setFormData({
      ...formData,
      collegeName: type === 'volunteer' ? '' : formData.collegeName,
      collegeAddress: type === 'volunteer' ? '' : formData.collegeAddress,
      presentEducation: type === 'volunteer' ? '' : formData.presentEducation,
      startDate: type === 'volunteer' ? '' : formData.startDate,
      endDate: type === 'volunteer' ? '' : formData.endDate,
      preferredActivity: type === 'intern' ? '' : formData.preferredActivity,
    });
    setErrors({});
    setIsOtherCollege(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    const aadharClean = formData.aadharNumber.replace(/\s+/g, '');
    const contactClean = formData.contactNumber.replace(/\D/g, '');

    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.contactNumber) {
      newErrors.contactNumber = 'Contact number is required';
    } else if (contactClean.length !== 10) {
      newErrors.contactNumber = 'Contact number must be exactly 10 digits';
    }
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.residentialAddress) newErrors.residentialAddress = 'Residential address is required';
    if (!formData.aadharNumber) {
      newErrors.aadharNumber = 'Aadhar number is required';
    } else if (!/^\d{12}$/.test(aadharClean)) {
      newErrors.aadharNumber = 'Aadhar number must be exactly 12 digits';
    }
    if (!formData.TransactionID) {
      newErrors.TransactionID = 'Transaction ID is required';
    } else if (!UPI_TRANSACTION_ID_REGEX.test(formData.TransactionID.trim())) {
      newErrors.TransactionID = 'Please enter a valid 12-digit UPI Transaction ID';
    }

    if (formType === 'intern') {
      if (!formData.collegeName) newErrors.collegeName = 'College name is required';
      if (!formData.collegeAddress) newErrors.collegeAddress = 'College address is required';
      if (!formData.presentEducation) newErrors.presentEducation = 'Present education is required';
      if (!formData.startDate) {
        newErrors.startDate = 'Start date is required';
      }
      if (!formData.endDate) {
        newErrors.endDate = 'End date is required';
      }
    }

    if (formType === 'volunteer' && !formData.preferredActivity) {
      newErrors.preferredActivity = 'Preferred activity is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Submitting form data:', { ...formData, formType });
      try {
        setSubmissionStatus('loading');
        
        const payload = {
          formType: formType === 'intern' ? 'Internship' : 'Volunteer',
          ...formData,
          TransactionID: normalizedTransactionId,
        };

        const API_URL = import.meta.env.VITE_API_URL || '';
        const response = await fetch(`${API_URL}/api/submit-form`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.success) {
          console.log('Backend response:', data);
          
          setSubmissionStatus('success');
          alert(`${formType === 'intern' ? 'Internship' : 'Volunteer'} application submitted successfully!`);
          setFormData({
            name: '',
            collegeName: '',
            collegeAddress: '',
            contactNumber: '',
            dateOfBirth: '',
            gender: '',
            residentialAddress: '',
            presentEducation: '',
            startDate: '',
            endDate: '',
            aadharNumber: '',
            preferredActivity: '',
            TransactionID: '',
          });
        } else {
          throw new Error(data.message || 'Server returned an error');
        }
      } catch (error: any) {
        console.error('Submission error:', error);
        setSubmissionStatus('error');
        alert(`Failed to submit application: ${error.message || 'Unknown error'}`);
      }
    } else {
      console.log('Validation errors:', errors);
    }
  };

  const openImageModal = (src: string) => {
    setSelectedImage(src);
  };

  const closeImageModal = () => {
    setSelectedImage('');
  };

  return (
    <div className="scroll-smooth">
      <div className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 bg-neutral-900 z-0"></div>
        <div className="container-custom relative z-10 text-center">
          <motion.h1
            className="text-white mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Join Us
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            We are excited to have you on board! Fill out the form below to start your journey as an intern or volunteer.
          </motion.p>
        </div>
      </div>

      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto"
          >
            <div className="flex justify-center mb-8">
              <div className="flex flex-col items-center">
                <div
                  onClick={() => handleToggle(formType === 'intern' ? 'volunteer' : 'intern')}
                  className="relative w-96 h-12 bg-primary-100 rounded-full cursor-pointer flex items-center justify-between px-2"
                >
                  <motion.div
                    className="absolute top-1 left-1 h-10 w-48 rounded-full bg-primary-500"
                    initial={false}
                    animate={{ x: formType === 'intern' ? 0 : 182 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                  <span
                    className={`relative z-10 w-48 text-center text-lg font-semibold transition-colors ${
                      formType === 'intern' ? 'text-white' : 'text-neutral-600'
                    }`}
                  >
                    Intern
                  </span>
                  <span
                    className={`relative z-10 w-48 text-center text-lg font-semibold transition-colors ${
                      formType === 'volunteer' ? 'text-white' : 'text-neutral-600'
                    }`}
                  >
                    Volunteer
                  </span>
                </div>
              </div>
            </div>

            <motion.form
              key={formType}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="bg-primary-50 p-8 rounded-lg shadow-md"
            >
              <h2 className="text-2xl font-semibold text-neutral-900 mb-6 text-center">
                {formType === 'intern' ? 'Internship Application' : 'Volunteer Application'}
              </h2>

              <div className="mb-4">
                <label className="flex items-center text-neutral-700 mb-2">
                  <User className="h-5 w-5 mr-2 text-primary-500" />
                  Name of Student
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter your name"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div className="mb-4">
                <label className="flex items-center text-neutral-700 mb-2">
                  <Phone className="h-5 w-5 mr-2 text-primary-500" />
                  Contact Number
                </label>
                <input
                  type="text"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter your contact number"
                />
                {errors.contactNumber && (
                  <p className="text-red-500 text-sm mt-1">{errors.contactNumber}</p>
                )}
              </div>

              <div className="mb-4">
                <label className="flex items-center text-neutral-700 mb-2">
                  <Calendar className="h-5 w-5 mr-2 text-primary-500" />
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  onClick={(e) => {
                    try {
                      if ('showPicker' in HTMLInputElement.prototype) {
                        e.currentTarget.showPicker();
                      }
                    } catch (err) {}
                  }}
                  className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                />
                {errors.dateOfBirth && (
                  <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>
                )}
              </div>

              <div className="mb-4">
                <label className="flex items-center text-neutral-700 mb-2">
                  <User className="h-5 w-5 mr-2 text-primary-500" />
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
                {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
              </div>

              <div className="mb-4">
                <label className="flex items-center text-neutral-700 mb-2">
                  <Home className="h-5 w-5 mr-2 text-primary-500" />
                  Residential Address
                </label>
                <textarea
                  name="residentialAddress"
                  value={formData.residentialAddress}
                  onChange={handleChange}
                  className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter your residential address"
                  rows={3}
                />
                {errors.residentialAddress && (
                  <p className="text-red-500 text-sm mt-1">{errors.residentialAddress}</p>
                )}
              </div>

              {formType === 'intern' && (
                <>
                  <div className="mb-4 relative">
                    <label className="flex items-center text-neutral-700 mb-2">
                      <Book className="h-5 w-5 mr-2 text-primary-500" />
                      Name of College
                    </label>
                    {isOtherCollege ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          name="collegeName"
                          value={formData.collegeName}
                          onChange={handleChange}
                          className="flex-1 p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="Enter your college name manually"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setIsOtherCollege(false);
                            setFormData({ ...formData, collegeName: '' });
                          }}
                          className="px-4 py-2 bg-neutral-200 hover:bg-neutral-300 transition-colors rounded-lg text-neutral-700"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="relative">
                        <input
                          type="text"
                          name="collegeName"
                          value={formData.collegeName}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            handleChange(e);
                            setShowCollegeDropdown(true);
                          }}
                          onFocus={() => setShowCollegeDropdown(true)}
                          onBlur={() => setTimeout(() => setShowCollegeDropdown(false), 200)}
                          className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="Type to search your college..."
                          autoComplete="off"
                        />
                        {showCollegeDropdown && (
                          <ul className="absolute z-20 w-full mt-1 bg-white border border-primary-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                            {sortedColleges.map((college, idx) => (
                              <li
                                key={idx}
                                className="p-3 hover:bg-primary-50 cursor-pointer text-neutral-700 transition-colors"
                                onMouseDown={() => {
                                  setFormData({ ...formData, collegeName: college });
                                  setShowCollegeDropdown(false);
                                }}
                              >
                                {college}
                              </li>
                            ))}
                            {sortedColleges.length === 0 && formData.collegeName !== '' && (
                              <li
                                className="p-3 hover:bg-primary-50 cursor-pointer text-primary-600 font-semibold transition-colors"
                                onMouseDown={() => {
                                  setIsOtherCollege(true);
                                  setShowCollegeDropdown(false);
                                }}
                              >
                                College not found? Click to enter "Other"
                              </li>
                            )}
                            <li
                              className="p-3 hover:bg-primary-50 cursor-pointer text-primary-600 font-semibold border-t transition-colors"
                              onMouseDown={() => {
                                setIsOtherCollege(true);
                                setFormData({ ...formData, collegeName: '' });
                                setShowCollegeDropdown(false);
                              }}
                            >
                              Other (Enter manually)
                            </li>
                          </ul>
                        )}
                      </div>
                    )}
                    {errors.collegeName && (
                      <p className="text-red-500 text-sm mt-1">{errors.collegeName}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="flex items-center text-neutral-700 mb-2">
                      <MapPin className="h-5 w-5 mr-2 text-primary-500" />
                      Address of College
                    </label>
                    <textarea
                      name="collegeAddress"
                      value={formData.collegeAddress}
                      onChange={handleChange}
                      className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Enter your college address"
                      rows={3}
                    />
                    {errors.collegeAddress && (
                      <p className="text-red-500 text-sm mt-1">{errors.collegeAddress}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="flex items-center text-neutral-700 mb-2">
                      <Book className="h-5 w-5 mr-2 text-primary-500" />
                      Present Education
                    </label>
                    <input
                      type="text"
                      name="presentEducation"
                      value={formData.presentEducation}
                      onChange={handleChange}
                      className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Enter your current education (e.g., B.A. 2nd Year)"
                    />
                    {errors.presentEducation && (
                      <p className="text-red-500 text-sm mt-1">{errors.presentEducation}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="flex items-center text-neutral-700 mb-2">
                      <Calendar className="h-5 w-5 mr-2 text-primary-500" />
                      Starting Date of Internship
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      onClick={(e) => {
                        try {
                          if ('showPicker' in HTMLInputElement.prototype) {
                            e.currentTarget.showPicker();
                          }
                        } catch (err) {}
                      }}
                      className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                    />
                    {errors.startDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="flex items-center text-neutral-700 mb-2">
                      <Calendar className="h-5 w-5 mr-2 text-primary-500" />
                      Ending Date of Internship
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      onClick={(e) => {
                        try {
                          if ('showPicker' in HTMLInputElement.prototype) {
                            e.currentTarget.showPicker();
                          }
                        } catch (err) {}
                      }}
                      className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                    />
                    {errors.endDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
                    )}
                  </div>
                </>
              )}

              {formType === 'volunteer' && (
                <div className="mb-4">
                  <label className="flex items-center text-neutral-700 mb-2">
                    <UserPlus className="h-5 w-5 mr-2 text-primary-500" />
                    Preferred Volunteer Activity
                  </label>
                  <select
                    name="preferredActivity"
                    value={formData.preferredActivity}
                    onChange={handleChange}
                    className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select an activity</option>
                    <option value="Teaching">Teaching</option>
                    <option value="Event Organization">Event Organization</option>
                    <option value="Community Outreach">Community Outreach</option>
                  </select>
                  {errors.preferredActivity && (
                    <p className="text-red-500 text-sm mt-1">{errors.preferredActivity}</p>
                  )}
                </div>
              )}

              <div className="mb-4">
                <label className="flex items-center text-neutral-700 mb-2">
                  <User className="h-5 w-5 mr-2 text-primary-500" />
                  Aadhar Number
                </label>
                <input
                  type="text"
                  name="aadharNumber"
                  value={formData.aadharNumber}
                  onChange={handleChange}
                  className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter your Aadhar number"
                />
                {errors.aadharNumber && (
                  <p className="text-red-500 text-sm mt-1">{errors.aadharNumber}</p>
                )}
              </div>

              <div className="mb-4 flex flex-col items-center">
                <p className="text-neutral-700 mb-2 text-center">
                  Please pay Rs.100 form charges on below mentioned number or QR and paste the transaction ID in the field below (click to enlarge):
                </p>
                <img
                  src="Ngo Images/Formpay.webp"
                  alt="Payment QR"
                  className="w-32 h-32 object-cover rounded-lg cursor-pointer border border-primary-200"
                  onClick={() => openImageModal("Ngo Images/Formpay.webp")}
                />
              </div>

              <div className="mb-4">
                <label className="flex items-center text-neutral-700 mb-2">
                  <User className="h-5 w-5 mr-2 text-primary-500" />
                  Transaction ID
                </label>
                <input
                  type="text"
                  name="TransactionID"
                  value={formData.TransactionID}
                  onChange={handleChange}
                  inputMode="numeric"
                  pattern="\d{12}"
                  className="w-full p-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter 12-digit UPI Transaction ID"
                />
                {transactionIdError && (
                  <p className="text-red-500 text-sm mt-1">{transactionIdError}</p>
                )}
              </div>

              {submissionStatus === 'success' && (
                <p className="text-green-500 text-center mb-4">Application submitted successfully!</p>
              )}
              {submissionStatus === 'error' && (
                <p className="text-red-500 text-center mb-4">Failed to submit application. Please try again.</p>
              )}

              <button
                type="submit"
                disabled={isSubmitDisabled}
                className={`mt-8 w-full ${
                  isSubmitDisabled ? 'bg-primary-300 cursor-not-allowed' : 'bg-primary-500 hover:bg-primary-600'
                } text-white py-3 rounded-lg transition-colors flex items-center justify-center`}
              >
                <UserPlus className="h-5 w-5 mr-2" />
                {submissionStatus === 'loading' ? 'Submitting Application...' : 'Submit Application'}
              </button>
            </motion.form>
          </motion.div>
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="relative bg-white p-4 rounded-lg max-w-3xl max-h-[90vh] overflow-auto">
            <button
              onClick={closeImageModal}
              className="absolute top-2 right-2 text-neutral-700 hover:text-neutral-900"
            >
              <X className="h-6 w-6" />
            </button>
            <img src={selectedImage} alt="Enlarged" className="max-w-full max-h-[80vh] rounded-lg" />
          </div>
        </div>
      )}
    </div>
  );
};

export default JoinUs;
