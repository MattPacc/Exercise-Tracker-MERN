import mongoose from 'mongoose';

// Strip query operators like {$gt: ...} out of any filter built from user input,
// and ignore filter fields that are not in the schema.
mongoose.set('sanitizeFilter', true);
mongoose.set('strictQuery', true);

if (!process.env.MONGODB_CONNECT_STRING) {
    console.error('MONGODB_CONNECT_STRING is not set. Add it to exercise-rest/.env');
    process.exit(1);
}

mongoose.connect(process.env.MONGODB_CONNECT_STRING)
    .then(() => console.log('Successfully connected to MongoDB using Mongoose!'))
    .catch(error => {
        console.error('Could not connect to MongoDB:', error.message);
        process.exit(1);
    });

/**
 * Define the schema
 */
const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, maxlength: 100 },
    reps: { type: Number, required: true, min: 1 },
    weight: { type: Number, required: true, min: 1 },
    unit: { type: String, required: true, enum: ['kgs', 'lbs'] },
    date: { type: String, required: true, match: /^\d\d-\d\d-\d\d$/ },
}, { strict: 'throw' });

/**
 * Compile the model from the schema. This must be done after defining the schema.
 */
const Exercise = mongoose.model('Exercise', exerciseSchema);

/**
 * Create a new Exercise
 * @param {{name: String, reps: Number, weight: Number, unit: String, date: String}} fields
 */
export const createExercise = async ({ name, reps, weight, unit, date }) => {
    return Exercise.create({ name, reps, weight, unit, date });
};

/**
 * Retrieve all Exercises
 */
export const findExercises = async () => {
    return Exercise.find({}).lean();
};

/**
 * Find an Exercise by ID
 * @param {String} _id
 */
export const findExerciseById = async (_id) => {
    return Exercise.findById(_id).lean();
};

/**
 * Replace the properties of the Exercise with the id value provided.
 * @return The updated exercise, or null if none had that id
 */
export const replaceExercise = async (_id, { name, reps, weight, unit, date }) => {
    return Exercise.findByIdAndUpdate(
        _id,
        { name, reps, weight, unit, date },
        { returnDocument: 'after', runValidators: true },
    ).lean();
};

/**
 * Delete an Exercise with the id value provided
 * @return The number of documents deleted
 */
export const deleteExercise = async (_id) => {
    const result = await Exercise.deleteOne({ _id });
    return result.deletedCount;
};
