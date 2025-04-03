const axios = require('axios');
const prisma = require('../lib/db');
const requestIp = require('request-ip')

const API_KEY = 'd7acab5bcf86475793a4eb79014ebfcb'; // Remplacez par votre clé API

// Fonction principale pour obtenir le pays
const getCountry = async (req) => {
  const url = 'https://api.ipgeolocation.io/ipgeo';
  // Récupération de l'IP avec priorité à x-forwarded-for pour Vercel
  // const clientIp = req?.headers['x-forwarded-for']?.split(',')[0]?.trim() || req?.ip || 'unknown';
  const clientIp = requestIp.getClientIp(req);
   console.log(clientIp,"---===")
  try {
    const response = await axios.get(url, {
      params: {
        apiKey: API_KEY,
        ip: clientIp
      }
    });
    const countryName = response.data.country_name; // Vérifiez que l'API renvoie bien 'country_name'
    console.log(countryName)
    return countryName;
  } catch (error) {
    console.error('Failed to get country:', error.message); // Log plus détaillé
    return 'Country not found';
  }
};

// Contrôleur pour sauvegarder un email
const saveEmail = async (req, res) => {
  const { email, name } = req.body;

  const country = await getCountry(req);
  const referrer = req.headers.referer || req.headers.referrer || 'not found';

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

  try {
    const updatedEmail = await prisma.email.update({
      where: { id: id },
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
      where: { id: id },
    });

    res.status(200).json(deletedEmail);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete email' });
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = { saveEmail, updateEmail, deleteEmail };
