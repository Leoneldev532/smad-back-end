const prisma = require("../lib/db");
const axios = require('axios');

// Configuration de MillionVerifier (remplacez par votre clé API)
const MILLIONVERIFIER_API_KEY = 'VOTRE_CLE_API';
const MILLIONVERIFIER_URL = 'https://api.millionverifier.com/api/v3/?apiKey=' + MILLIONVERIFIER_API_KEY;

// Fonction pour vérifier l'email avec MillionVerifier
async function verifyEmail(email) {
  try {
    const response = await axios.get(`${MILLIONVERIFIER_URL}&email=${email}`);
    return response.data;
  } catch (error) {
    throw new Error('Erreur lors de la vérification MillionVerifier');
  }
}

// Contrôleur pour sauvegarder un email
const saveEmail = async (req, res) => {
  const { email, name } = req.body;
  const { project } = req;

  try {
    // Vérification de l'email avec MillionVerifier
    const verificationResult = await verifyEmail(email);

    // Gestion des différents statuts de vérification
    switch (verificationResult.result) {
      case 'ok':
        // Email valide, on peut l'enregistrer
        const newEmail = await prisma.email.create({
          data: {
            email,
            projectId: project.id,
            name: project.withName ? name : undefined,
          },
        });
        res.status(201).json(newEmail);
        break;

      case 'invalid':
        res.status(400).json({ 
          error: 'Adresse email invalide',
          details: 'L\'email n\'existe pas ou est incorrect'
        });
        break;

      case 'disposable':
        res.status(400).json({ 
          error: 'Email temporaire détecté',
          details: 'Les adresses email jetables ne sont pas acceptées'
        });
        break;

      case 'catch_all':
        res.status(400).json({ 
          error: 'Email catch-all détecté',
          details: 'Les adresses email catch-all ne sont pas acceptées'
        });
        break;

      case 'unknown':
        res.status(400).json({ 
          error: 'Statut email inconnu',
          details: 'Impossible de vérifier l\'email'
        });
        break;

      default:
        res.status(400).json({ 
          error: 'Erreur de vérification',
          details: 'Résultat de vérification non reconnu'
        });
    }
  } catch (error) {
    // Gestion des erreurs spécifiques
    if (error.message.includes('MillionVerifier')) {
      res.status(503).json({ 
        error: 'Service de vérification indisponible',
        details: 'Le service MillionVerifier est temporairement inaccessible'
      });
    } else if (error.code === 'P2002') {
      res.status(409).json({ 
        error: 'Email déjà existant',
        details: 'Cet email existe déjà dans la base de données'
      });
    } else {
      res.status(500).json({ 
        error: 'Erreur serveur',
        details: error.message 
      });
    }
  } finally {
    await prisma.$disconnect();
  }
};

// Contrôleur pour mettre à jour un email
const updateEmail = async (req, res) => {
  const { id } = req.params;
  const { email } = req.body;

  try {
    // Vérification de l'email avec MillionVerifier
    const verificationResult = await verifyEmail(email);

    if (verificationResult.result !== 'ok') {
      return res.status(400).json({ 
        error: 'Email invalide',
        details: `Statut de vérification: ${verificationResult.result}`
      });
    }

    const updatedEmail = await prisma.email.update({
      where: { id: id },
      data: { email },
    });

    res.status(200).json(updatedEmail);
  } catch (error) {
    if (error.message.includes('MillionVerifier')) {
      res.status(503).json({ 
        error: 'Service de vérification indisponible',
        details: 'Le service MillionVerifier est temporairement inaccessible'
      });
    } else if (error.code === 'P2025') {
      res.status(404).json({ 
        error: 'Email non trouvé',
        details: 'L\'email à mettre à jour n\'existe pas'
      });
    } else {
      res.status(500).json({ 
        error: 'Erreur serveur',
        details: error.message 
      });
    }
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
    if (error.code === 'P2025') {
      res.status(404).json({ 
        error: 'Email non trouvé',
        details: 'L\'email à supprimer n\'existe pas'
      });
    } else {
      res.status(500).json({ 
        error: 'Erreur serveur',
        details: error.message 
      });
    }
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = { saveEmail, updateEmail, deleteEmail };