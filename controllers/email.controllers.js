const axios = require('axios');
const prisma = require('../lib/db');
const requestIp = require('request-ip');

const API_KEY = process.env.IPGEOLOCATION_API_KEY; // Utilisez une variable d'environnement pour la clé API

// Fonction pour obtenir l'URL référente
async function getReferrer(url) {
  try {
    const response = await axios.get(url);
    const referrer = response.request.res.responseUrl;
    return referrer;
  } catch (error) {
    console.error('Error fetching the URL:', error);
    return null;
  }
}

// Fonction principale pour obtenir le pays
const getCountry = async (req) => {
  const url = 'https://api.ipgeolocation.io/ipgeo';
  const clientIp = requestIp.getClientIp(req);
  const referrer = await getReferrer(req.get('Referrer') || '/');

  try {
    const response = await axios.get(url, {
      params: {
        apiKey: API_KEY,
        ip: clientIp
      },
      headers: {
        'Referer': referrer // Ajoutez l'en-tête Referer ici
      }
    });
    return response.data.country_name || 'Unknown';
  } catch (error) {
    console.error('Failed to get country:', error.message);
    return 'Country not found';
  }
};

// Contrôleur pour sauvegarder un email
const saveEmail = async (req, res) => {
  const { email, name } = req.body;

  if (!email || !name) {
    return res.status(400).json({ error: 'Email and name are required' });
  }

  const country = await getCountry(req);
  const referrer = await getReferrer(req.get('Referrer') || '/');
  const { project } = req;

  try {
    const newEmail = await prisma.email.create({
      data: {
        email,
        projectId: project.id,
        name: project.withName ? name : undefined,
        referrer,
        country,
      },
    });

    res.status(201).json(newEmail);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save email' });
  } finally {
    await prisma.$disconnect();
  }
};

// Contrôleur pour mettre à jour un email
const updateEmail = async (req, res) => {
  const { id } = req.params;
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const updatedEmail = await prisma.email.update({
      where: { id: Number(id) },
      data: { email },
    });

    res.status(200).json(updatedEmail);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update email' });
  } finally {
    await prisma.$disconnect();
  }
};

// Contrôleur pour supprimer un email
const deleteEmail = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedEmail = await prisma.email.delete({
      where: { id: Number(id) },
    });

    res.status(200).json(deletedEmail);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete email' });
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = { saveEmail, updateEmail, deleteEmail };
