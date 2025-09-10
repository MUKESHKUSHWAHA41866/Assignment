// routes/submissions.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const Submission = require('../models/Submission');
const User = require('../models/User');
const { auth, requireRole } = require('../middleware/auth');
const PDFDocument = require('pdfkit');

const uploadsDir = path.join(__dirname, '..', 'uploads');
const reportsDir = path.join(__dirname, '..', 'reports');
if(!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
if(!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir);

// multer local storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + uuidv4() + ext);
  }
});
const upload = multer({ storage });

/**
 * POST /submissions/upload
 * patient uploads an image + details
 */
router.post('/upload', auth, upload.single('image'), async (req,res)=>{
  try {
    if(req.user.role !== 'patient') return res.status(403).json({ message: 'Only patients can upload' });
    const { name, patientId, email, note } = req.body;
    if(!req.file) return res.status(400).json({ message: 'Image required' });
    const imageUrl = `/uploads/${path.basename(req.file.path)}`;
    const submission = new Submission({
      patient: req.user.id,
      name, patientId, email, note,
      originalImageUrl: imageUrl,
      status: 'uploaded'
    });
    await submission.save();
    res.json({ message: 'Uploaded', submission });
  } catch(e) { console.error(e); res.status(500).json({ message: 'Server error' }); }
});

// patient: get own submissions
router.get('/mine', auth, async (req,res)=>{
  try {
    const subs = await Submission.find({ patient: req.user.id }).sort({ createdAt: -1 });
    res.json(subs);
  } catch(e) { console.error(e); res.status(500).json({ message: 'Server error' }); }
});

// admin list all
router.get('/', auth, async (req,res)=>{
  try {
    if(req.user.role !== 'admin') return res.status(403).json({ message: 'Only admin' });
    const subs = await Submission.find().populate('patient').sort({ createdAt: -1 });
    res.json(subs);
  } catch(e) { console.error(e); res.status(500).json({ message: 'Server error' }); }
});

// get submission by id (patient can access own, admin can access any)
router.get('/:id', auth, async (req,res)=>{
  try {
    const sub = await Submission.findById(req.params.id);
    if(!sub) return res.status(404).json({ message: 'Not found' });
    if(req.user.role === 'patient' && sub.patient.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    res.json(sub);
  } catch(e) { console.error(e); res.status(500).json({ message: 'Server error' }); }
});

/**
 * POST /submissions/:id/annotate
 * admin sends { annotationJson, annotatedImageDataUrl }
 */
router.post('/:id/annotate', auth, async (req,res)=>{
  try {
    if(req.user.role !== 'admin') return res.status(403).json({ message: 'Only admin' });
    const { annotationJson, annotatedImageDataUrl } = req.body;
    const sub = await Submission.findById(req.params.id);
    if(!sub) return res.status(404).json({ message: 'Not found' });

    // save annotated image (dataURL like "data:image/png;base64,.....")
    const matches = annotatedImageDataUrl.match(/^data:(.+);base64,(.+)$/);
    if(!matches) return res.status(400).json({ message: 'Invalid image' });
    const ext = matches[1].split('/')[1] || 'png';
    const buffer = Buffer.from(matches[2], 'base64');
    const fileName = `${Date.now()}-${uuidv4()}.${ext}`;
    const filePath = path.join(uploadsDir, fileName);
    fs.writeFileSync(filePath, buffer);

    sub.annotationJson = annotationJson;
    sub.annotatedImageUrl = `/uploads/${fileName}`;
    sub.status = 'annotated';
    await sub.save();
    res.json({ message: 'Annotation saved', submission: sub });
  } catch(e) { console.error(e); res.status(500).json({ message: 'Server error' }); }
});

/**
 * POST /submissions/:id/generate-report
 * admin triggers pdf generation (returns report url)
 */
router.post('/:id/generate-report', auth, async (req,res)=>{
  try {
    if(req.user.role !== 'admin') return res.status(403).json({ message: 'Only admin' });
    const sub = await Submission.findById(req.params.id).populate('patient');
    if(!sub) return res.status(404).json({ message: 'Not found' });

    const doc = new PDFDocument({ autoFirstPage: false });
    const pdfName = `report-${Date.now()}-${uuidv4()}.pdf`;
    const pdfPath = path.join(reportsDir, pdfName);
    const writeStream = fs.createWriteStream(pdfPath);
    doc.pipe(writeStream);

    doc.addPage({ size: 'A4', margin: 50 });
    doc.fontSize(18).text('OralVis Healthcare - Patient Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Name: ${sub.name || sub.patient?.name || ''}`);
    doc.text(`Patient ID: ${sub.patientId || ''}`);
    doc.text(`Email: ${sub.email || sub.patient?.email || ''}`);
    doc.text(`Upload date: ${sub.createdAt.toISOString()}`);
    doc.moveDown();
    doc.text('Notes:');
    doc.fontSize(11).text(sub.note || 'No notes provided');

    // add images (original and annotated) if present
    const maxWidth = 450;
    doc.addPage();
    doc.fontSize(14).text('Original Image', { underline: true });
    const origPath = sub.originalImageUrl && sub.originalImageUrl.startsWith('/uploads/')
      ? path.join(__dirname, '..', sub.originalImageUrl)
      : null;
    if(origPath && fs.existsSync(origPath)) {
      doc.image(origPath, { fit: [maxWidth, 400], align: 'center' });
    } else {
      doc.text('Original image not found');
    }

    doc.addPage();
    doc.fontSize(14).text('Annotated Image', { underline: true });
    const annPath = sub.annotatedImageUrl && sub.annotatedImageUrl.startsWith('/uploads/')
      ? path.join(__dirname, '..', sub.annotatedImageUrl)
      : null;
    if(annPath && fs.existsSync(annPath)) {
      doc.image(annPath, { fit: [maxWidth, 400], align: 'center' });
    } else {
      doc.text('Annotated image not found');
    }

    doc.end();

    writeStream.on('finish', async ()=>{
      const reportUrl = `/reports/${pdfName}`;
      sub.reportUrl = reportUrl;
      sub.status = 'reported';
      await sub.save();
      res.json({ message: 'Report generated', reportUrl });
    });
    writeStream.on('error', (err)=> {
      console.error(err);
      res.status(500).json({ message: 'PDF write error' });
    });
  } catch(e) { console.error(e); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
