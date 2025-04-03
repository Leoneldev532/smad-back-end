const axios = require('axios');
const prisma = require("../lib/db");

// Fonction pour vérifier un email avec ZeroBounce
const verifyEmail = async (email) => {
  const apiKey = process.env.ZERO_BOUNCE; // Remplacez par votre clé API ZeroBounce
  const url = `https://api.zerobounce.net/v2/validate?api_key=${apiKey}&email=${encodeURIComponent(email)}`;
  console.log(apiKey,"---011110--")
  try {
    const response = await axios.get(url);
    console.log(response,"---00--")
    return response.data;
  } catch (error) {
    throw new Error('Failed to verify email');
  }
};

// Contrôleur pour sauvegarder un email
const saveEmail = async (req, res) => {
  const { email, name } = req.body;
  const { project } = req;
  console.log(project, email, name);

  try {
    // Vérifier l'email avec ZeroBounce
    const validationResult = await verifyEmail(email);

    if (validationResult.status === 'valid') {
      const newEmail = await prisma.email.create({
        data: {
          email,
          projectId: project.id,
          name: project.withName ? name : undefined,
        },
      });

      res.status(201).json(newEmail);
    } else {
      // Vérifier si l'email n'existe pas
      if (validationResult.sub_status === 'does_not_exist') {
        res.status(400).json({ error: 'Cet email n\'existe pas' });
      } else {
        res.status(400).json({ error: 'Invalid email address' });
      }
    }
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
    // Vérifier l'email avec ZeroBounce
    const validationResult = await verifyEmail(email);



    if (validationResult.status === 'valid') {
      const updatedEmail = await prisma.email.update({
        where: { id: id },
        data: { email },
      });

      res.status(200).json(updatedEmail);
    } else {
      // Vérifier si l'email n'existe pas
      if (validationResult.sub_status === 'does_not_exist') {
        res.status(400).json({ error: 'Cet email n\'existe pas' });
      } else {
        res.status(400).json({ error: 'Invalid email address' });
      }
    }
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
