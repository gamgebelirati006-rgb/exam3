const { parfiumSchema } = require('../models/parfium-schema');

async function resolveproductId(req, res, next) {
    try {
        const id = parseInt(req.params.productId, 10);

        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        const parfume = await parfiumSchema.findOne({
            where: { id }
        });

        if (!parfume) {
            return res.status(404).json({
                success: false,
                message: "Perfume not found",
            });
        }

        req.parfume = parfume;
        next();

    } catch (err) {
        console.error("MIDDLEWARE ERROR:", err);
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
}

module.exports = { resolveproductId };
