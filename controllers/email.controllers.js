
const  prisma = require("../lib/db");

// Contrôleur pour sauvegarder un email
const saveEmail = async (req, res) => {
  const { email,name } = req.body;
  const { project } = req;
  console.log(project,email,name)
  try {
    const newEmail = await prisma.email.create({
      data: {
        email,
        projectId: project.id,
        name: project.withName ? name : undefined,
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
