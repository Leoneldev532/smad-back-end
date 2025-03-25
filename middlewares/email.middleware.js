const dayjs = require("dayjs");
const prisma = require("../lib/db");

const validateRequest = async (req, res, next) => {
  const { private_key, project_id } = req.body;

  // Step 1: Validate private_key
  if (!private_key) {
    return res.status(400).json({ error: 'private key is required' });
  }
  // Step 2: Check if the private key exists
  const privateKeyRecord = await prisma.privateKey.findUnique({
    where: { key: private_key },
  });

  // Check if the private key was found
  if (!privateKeyRecord) {
    return res.status(400).json({ error: 'Invalid private key' });
  }

  // Step 3: Retrieve the user associated with the private key
  const user = await prisma.user.findUnique({
    where: { id: privateKeyRecord.userId },
    include: { privateKey: true },
  });

  // Check if the user exists
  if (!user) {
    return res.status(400).json({ error: 'User not found' });
  }

  // Step 4: Check if the private key has expired
  if (user.privateKey && user.privateKey.expiresAt) {
    const isExpired = dayjs(user.privateKey.expiresAt).isBefore(dayjs());

    if (isExpired) {
      return res.status(500).json({ error: 'Your subscription has expired. Please renew your subscription.' });
    }
  }

  // Step 5: Check if the project belongs to the user
  const project = await prisma.project.findUnique({
    where: { id: project_id, userId: user.id },
  });

  if (!project) {
    return res.status(400).json({ error: 'Invalid project ID or the project does not belong to the user' });
  }

  // Attach user and project information to the request
  console.log(project,"------")
  req.user = user;
  req.project = project;
  next();
};

module.exports = validateRequest;
