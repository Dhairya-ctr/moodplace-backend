import Place from "../models/Place.js"

export const getPlaces = async (req, res) => {
    try {
        const { mood } = req.query

        const places = await Place.find({
            mood: mood
        })

        res.json(places)
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Server error" })
    }
}