import mongoose from "mongoose"

const placeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, enum: ['cafe', 'restaurant', 'coworking', 'street-food'], required: true },
    mood: { type: [String], enum: ['work-mode', 'date-night', 'quick-bite', 'budget-food'] },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: { type: [Number], required: true }  // [lng, lat]
    },
    address: String,
    area: String,
    rating: { type: Number, min: 0, max: 5, default: 0 },
    image: String,
    tags: [String],   // ['wifi', 'quiet', 'rooftop', ...]
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
})

placeSchema.index({ location: '2dsphere' })

export default mongoose.model('Place', placeSchema)