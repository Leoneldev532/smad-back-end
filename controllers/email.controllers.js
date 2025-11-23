const axios = require('axios');
const prisma = require('../lib/db');
const requestIp = require('request-ip')

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validateUUID = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);

const getCountry = async (req) => {
  const url = 'https://api.ipgeolocation.io/ipgeo';
  const clientIp = requestIp.getClientIp(req);
  try {
    const response = await axios.get(url, {
      params: {
        apiKey:process.env.IPGEOLOCATION_API_KEY,
        ip: clientIp
      }
    });
    const countryName = response.data.country_name; 
    return countryName;
  } catch (error) {
    console.error('Failed to get country:', error.message); 
    return 'Country not found';
  }
};

const saveEmail = async (req, res) => {
  const { email, name } = req.body;

  if (!email || !validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  if (name && typeof name !== 'string') {
    return res.status(400).json({ error: 'Invalid name' });
  }

  const country = await getCountry(req);
  const referrer = (req.get("Referrer") || req.get("Referer") || "/").trim().substring(0, 1000);
  const { project } = req;

  try {
    const newEmail = await prisma.email.create({
      data: {
        email,
        projectId: project.id,
        name: project.withName ? (name ? name.trim() : undefined) : undefined,
        referrer,
        country,
      },
    });

    res.status(201).json(newEmail);
  } catch (error) {
    console.error('Error saving email:', error);
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Failed to save email' });
  }
};


const updateEmail = async (req, res) => {
  const { id } = req.params;
  const { email } = req.body;

  if (!id || !validateUUID(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  if (!email || !validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  try {
    const updatedEmail = await prisma.email.update({
      where: { id, projectId: req.project.id },
      data: { email },
    });

    res.status(200).json(updatedEmail);
  } catch (error) {
    console.error('Error updating email:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Email not found' });
    }
    res.status(500).json({ error: 'Failed to update email' });
  }
};


const deleteEmail = async (req, res) => {
  const { id } = req.params;

  if (!id || !validateUUID(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  try {
    const deletedEmail = await prisma.email.delete({
      where: { id, projectId: req.project.id },
    });

    res.status(200).json(deletedEmail);
  } catch (error) {
    console.error('Error deleting email:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Email not found' });
    }
    res.status(500).json({ error: 'Failed to delete email' });
  }
};

module.exports = { saveEmail, updateEmail, deleteEmail };
