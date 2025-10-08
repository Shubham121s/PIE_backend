import ConsultationRequest from '../models/ConsultationRequest.js';


export const submitConsultationRequest = async (req, res, next) => {
  try {
    const { companyName, yourName, workEmail, phoneNumber, numberOfEmployees } = req.body;

    if (!companyName || !yourName || !workEmail || !phoneNumber || !numberOfEmployees) {
      return res.status(400).json({ message: 'Please fill out all required fields.' });
    }

    
    const newRequest = await ConsultationRequest.create({
      companyName,
      yourName,
      workEmail,
      phoneNumber,
      numberOfEmployees,
    });

    res.status(201).json({ message: 'Consultation request submitted successfully!', data: newRequest });
  } catch (error) {
    
    next(error);
  }
};


// This function is for the admin and is not affected by the change.
export const getConsultationRequests = async (req, res, next) => {
  try {
    const requests = await ConsultationRequest.find().sort({ createdAt: -1 });
    res.status(200).json(requests);
  } catch (error) {
    next(error);
  }
};