const router = require('express').Router();
const multer = require('multer');
const Document = require('../models/Document');
router.use(require('../middleware/authMiddleware'));

const TYPES = ['photo', 'resume', 'tenth', 'inter', 'btech', 'mtech'];
const upload = multer({ limits: { fileSize: 2 * 1024 * 1024 } }).single('file');
const mine = (req) => ({ user: req.userId, type: req.params.type });

router.get('/', async (req, res) => {
  res.json(await Document.find({ user: req.userId }).select('type name'));
});

router.put('/:type', (req, res, next) => {
  upload(req, res, async (err) => {
    try {
      if (err) return res.status(400).json({ message: 'File must be under 2 MB' });
      const { type } = req.params;
      const allowed = ['image/jpeg', 'image/png'];
      if (type !== 'photo') allowed.push('application/pdf');
      if (!TYPES.includes(type) || !req.file || !allowed.includes(req.file.mimetype)) {
        return res.status(400).json({ message: 'Use JPG or PNG (PDF for documents)' });
      }
      const { originalname: name, mimetype: mime, buffer: data } = req.file;
      await Document.findOneAndUpdate(mine(req), { name, mime, data }, { upsert: true });
      res.json({ message: 'Uploaded' });
    } catch (error) {
      next(error);
    }
  });
});

router.get('/:type', async (req, res) => {
  const doc = await Document.findOne(mine(req));
  if (!doc) return res.status(404).json({ message: 'File not found' });
  res.set('X-Content-Type-Options', 'nosniff').type(doc.mime).send(doc.data);
});

module.exports = router;
