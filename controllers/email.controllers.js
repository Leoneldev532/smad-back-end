
const { default: axios } = require("axios");
const  prisma = require("../lib/db");
const countriesDb = require('../lib/countries.json');

function getCountryNameByCode(countryCode) {
  const country = countriesDb.find(c => c.alpha2 === countryCode);
  return country ? country.name : "Country not found";
}

const getCountry = async (req) => {
  const url = `https://api.country.is`;
  const clientIp = req?.ip || req?.headers['x-forwarded-for']?.split(',')[0] || 'unknown';
  try {
      const response = await axios.get(url, { params: { ip: clientIp } });
      const countryCode = response.data.country;
      const countryName = getCountryNameByCode(countryCode);
      return countryName;
  } catch (error) {
      console.log('Failed to get country', error);
      return 'Country not found';
  }
};


// Contrôleur pour sauvegarder un email
const saveEmail = async (req, res) => {
  const { email,name } = req.body;

  const country = await getCountry();
  const referrer = req.headers.referer || req.headers.referrer || 'not found';

  const { project } = req;
  try {
    const newEmail = await prisma.email.create({
      data: {
        email,
        projectId: project.id,
        name: project.withName ? name : undefined,
        referrer,
        country
      },
    });

    res.status(201).json(newEmail);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save email' });
  }finally{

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
  }finally{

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
  }finally{

    await prisma.$disconnect();
  }
};




module.exports = { saveEmail, updateEmail, deleteEmail};
