
const prisma = require('../lib/db');
const saveMapLink = async (req, res) => {
  const { link, project_id } = req.body;

  try {
    // Vérification des champs requis
    if (!link || !project_id) {
      return res.status(400).json({
        error: 'Link and projectId are required'
      });
    }

    // Création de la nouvelle map
    const newMap = await prisma.map.create({
      data: {
        link,
        projectId:project_id,
      },
    });

    res.status(201).json({
      success: true,
      data: newMap
    });
  } catch (error) {
    // console.error('Failed to save map link:', error.message);
    res.status(500).json({
      error: 'Failed to save map link',
      message: error.message
    });
  } finally {
    await prisma.$disconnect();
  }
};


const getMapLink = async (req, res) => {
  const { map_id, project_id } = req.query;

  try {
    // Vérification de la présence des deux paramètres
    if (!map_id || !project_id) {
      return res.status(400).json({
        error: 'Map ID and projectId are required'
      });
    }

    const map = await prisma.map.findFirst({
      where: {
        id: map_id,
        projectId: project_id
      },
      select: {
        link: true
      }
    });

    if (!map) {
      return res.status(404).json({
        error: 'Map not found for this project'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        link: map.link
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to get map link',
      message: error.message
    });
  } finally {
    await prisma.$disconnect();
  }
};


module.exports = { saveMapLink , getMapLink};
