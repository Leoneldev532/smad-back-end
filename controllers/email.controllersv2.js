const axios = require('axios');
const prisma = require("../lib/db");


const verifyEmail = async (email) => {
  const apiKey = process.env.ZERO_BOUNCE; 
  const url = `https://api.zerobounce.net/v2/validate?api_key=${apiKey}&email=${encodeURIComponent(email)}`;
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    throw new Error('Failed to verify email');
  }
};

const saveEmail = async (req, res) => {

  const { email, name } = req.body;
  const { project } = req;

  try {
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

const updateEmail = async (req, res) => {
  const { id } = req.params;
  const { email } = req.body;

  try {
    const validationResult = await verifyEmail(email);

    if (validationResult.status === 'valid') {
      const updatedEmail = await prisma.email.update({
        where: { id: id },
        data: { email },
      });

      res.status(200).json(updatedEmail);
    } else {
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
