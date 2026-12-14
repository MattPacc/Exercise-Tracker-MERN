import * as exercises from './exercises_model.mjs';
import { body, param, matchedData, validationResult } from 'express-validator';
import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';

const PORT = process.env.PORT || 3000;

const app = express();

// Security headers (CSP, no MIME sniffing, no framing, etc.) and no "X-Powered-By: Express".
app.use(helmet());
app.disable('x-powered-by');

// Limit each client to 100 requests per 15 minutes to blunt brute-force and flooding.
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
}));

// Only accept small JSON bodies.
app.use(express.json({ limit: '10kb' }));

const DATE_FORMAT = /^\d\d-\d\d-\d\d$/;

const exerciseRules = [
    body('name').isString().trim().isLength({ min: 1, max: 100 }),
    body('reps').isInt({ min: 1, max: 100000 }).toInt(),
    body('weight').isInt({ min: 1, max: 100000 }).toInt(),
    body('unit').isIn(['kgs', 'lbs']),
    body('date').isString().matches(DATE_FORMAT),
];

const idRule = param('_id').isMongoId();

/**
 * Reject the request with 400 if any validation rule failed.
 */
function validate(req, res, next) {
    if (!validationResult(req).isEmpty()) {
        return res.status(400).json({ Error: 'Invalid Request' });
    }
    next();
}

/**
 * Pull only the validated, sanitized exercise fields out of the request,
 * so unexpected properties or operator objects never reach the database.
 */
function exerciseFields(req) {
    const { name, reps, weight, unit, date } = matchedData(req, { locations: ['body'] });
    return { name, reps, weight, unit, date };
}

/**
 * Create a new exercise with the name, reps, weight, unit and date provided in the body.
 */
app.post('/exercises', exerciseRules, validate, async (req, res) => {
    const exercise = await exercises.createExercise(exerciseFields(req));
    res.status(201).json(exercise);
});

/**
 * Retrieve all exercises.
 */
app.get('/exercises', async (req, res) => {
    res.json(await exercises.findExercises());
});

/**
 * Retrieve the exercise corresponding to the ID provided in the URL.
 */
app.get('/exercises/:_id', idRule, validate, async (req, res) => {
    const exercise = await exercises.findExerciseById(req.params._id);
    if (exercise === null) {
        return res.status(404).json({ Error: 'Resource Not Found' });
    }
    res.json(exercise);
});

/**
 * Replace the exercise whose id is provided in the path with the values in the body.
 */
app.put('/exercises/:_id', idRule, exerciseRules, validate, async (req, res) => {
    const updated = await exercises.replaceExercise(req.params._id, exerciseFields(req));
    if (!updated) {
        return res.status(404).json({ Error: 'Resource Not Found' });
    }
    res.json(updated);
});

/**
 * Delete the exercise whose id is provided in the path.
 */
app.delete('/exercises/:_id', idRule, validate, async (req, res) => {
    const deletedCount = await exercises.deleteExercise(req.params._id);
    if (deletedCount !== 1) {
        return res.status(404).json({ Error: 'Resource Not Found' });
    }
    res.status(204).send();
});

app.use((req, res) => {
    res.status(404).json({ Error: 'Resource Not Found' });
});

// Express 5 forwards rejected promises here. Log details server-side only;
// never send stack traces or database messages to the client.
app.use((err, req, res, next) => {
    console.error(err);
    if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') {
        return res.status(400).json({ Error: 'Invalid Request' });
    }
    res.status(500).json({ Error: 'Request Failed' });
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}...`);
});
