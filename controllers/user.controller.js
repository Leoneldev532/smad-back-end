
const  prisma = require("../lib/db");


// Contrôleur pour récupérer tous les projets d'un utilisateur
const getUserProjects = async (req, res) => {
    const { user } = req;
  
    try {
      const projects = await prisma.project.findMany({
        where: { userId: user.id },
      });
  
      res.status(200).json(projects);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve user projects' });
    }finally{
        
        await prisma.$disconnect();
      }
  };
  
  // Contrôleur pour récupérer tous les emails d'un projet
  const getProjectEmails = async (req, res) => {
    const { project_id } = req.params;
  
    try {
      const emails = await prisma.email.findMany({
        where: { projectId: project_id },
      });
  
      res.status(200).json(emails);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve project emails' });
    }finally{
        
        await prisma.$disconnect();
      }
  };


  
module.exports = { getProjectEmails,getUserProjects};
