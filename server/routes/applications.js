const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const JobApplication = require('../models/JobApplication');

const allowedStatuses = ['applied', 'interview', 'rejected', 'offer'];
const allowedFields = ['company', 'role', 'dateApplied', 'status', 'jobLink', 'notes'];

const validationError = (message) => {
  const err = new Error(message);
  err.status = 400;
  return err;
};

const validateObjectId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid application ID' });
  }
  next();
};

const validateAndNormalizePayload = (body, isCreate) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw validationError('Request body must be a JSON object');
  }

  const unknownFields = Object.keys(body).filter((field) => !allowedFields.includes(field));
  if (unknownFields.length > 0) {
    throw validationError(`Unsupported fields: ${unknownFields.join(', ')}`);
  }

  if (isCreate && Object.keys(body).length === 0) {
    throw validationError('Company and role are required');
  }

  if (!isCreate && Object.keys(body).length === 0) {
    throw validationError('At least one application field is required');
  }

  const normalized = {};

  if (body.company !== undefined) {
    if (typeof body.company !== 'string' || !body.company.trim()) {
      throw validationError('Company is required');
    }
    if (body.company.trim().length > 100) {
      throw validationError('Company must be 100 characters or fewer');
    }
    normalized.company = body.company.trim();
  } else if (isCreate) {
    throw validationError('Company is required');
  }

  if (body.role !== undefined) {
    if (typeof body.role !== 'string' || !body.role.trim()) {
      throw validationError('Role is required');
    }
    if (body.role.trim().length > 100) {
      throw validationError('Role must be 100 characters or fewer');
    }
    normalized.role = body.role.trim();
  } else if (isCreate) {
    throw validationError('Role is required');
  }

  if (body.status !== undefined) {
    if (!allowedStatuses.includes(body.status)) {
      throw validationError('Status must be one of: applied, interview, rejected, offer');
    }
    normalized.status = body.status;
  }

  if (body.jobLink !== undefined) {
    if (typeof body.jobLink !== 'string') {
      throw validationError('Job link must be a string');
    }
    const jobLink = body.jobLink.trim();
    if (jobLink.length > 2048) {
      throw validationError('Job link must be 2048 characters or fewer');
    }
    if (jobLink) {
      try {
        const url = new URL(jobLink);
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
      } catch {
        throw validationError('Job link must be a valid http or https URL');
      }
    }
    normalized.jobLink = jobLink;
  }

  if (body.notes !== undefined) {
    if (typeof body.notes !== 'string') {
      throw validationError('Notes must be a string');
    }
    if (body.notes.trim().length > 2000) {
      throw validationError('Notes must be 2000 characters or fewer');
    }
    normalized.notes = body.notes.trim();
  }

  if (body.dateApplied !== undefined) {
    if (body.dateApplied === null || body.dateApplied === '') {
      throw validationError('Date applied must be a valid date');
    }
    const dateApplied = new Date(body.dateApplied);
    if (Number.isNaN(dateApplied.getTime())) {
      throw validationError('Date applied must be a valid date');
    }
    normalized.dateApplied = dateApplied;
  }

  return normalized;
};

// CREATE
router.post('/', async (req, res) => {
  try {
    const application = new JobApplication(validateAndNormalizePayload(req.body, true));
    await application.save();
    res.status(201).json(application);
  } catch (err) {
    err.status = err.status || 400;
    throw err;
  }
});

// READ ALL
router.get('/', async (req, res, next) => {
  try {
    const applications = await JobApplication.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    next(err);
  }
});

// READ ONE
router.get('/:id', validateObjectId, async (req, res, next) => {
  try {
    const application = await JobApplication.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Not found' });
    res.json(application);
  } catch (err) {
    next(err);
  }
});

// UPDATE
router.put('/:id', validateObjectId, async (req, res, next) => {
  try {
    const updates = validateAndNormalizePayload(req.body, false);
    const application = await JobApplication.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ error: 'Not found' });
    res.json(application);
  } catch (err) {
    err.status = err.status || 400;
    next(err);
  }
});

// DELETE
router.delete('/:id', validateObjectId, async (req, res, next) => {
  try {
    const application = await JobApplication.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;