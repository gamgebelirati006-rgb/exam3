const { parfiumSchema } = require('../models/parfium-schema');
const { z, success } = require('zod');

async function addService(req, res) {
    try {
        const schema = z.object({
            title: z.string().max(100),
            description: z.string(),
            complated: z.boolean().default(false),
            priority: z.enum(['low', 'medium', 'high']),
            dueDate: z.string().nullable().optional(),
        });

        const validateBody = schema.safeParse(req.body);

        if (!validateBody.success) {
            return res.status(400).json({
                success: false,
                errors: validateBody.error.errors,
            });
        }

        const newParfume = await parfiumSchema.create(validateBody.data);

        return res.status(201).json({
            success: true,
            message: "Object created successfully",
            data: newParfume,
        });

    } catch (err) {
        console.error("SERVICE ERROR:", err);
        return res.status(500).json({
            success: false,
            error: err.message,
        });
    }
}

async function getAll(req, res) {
    try {
        const allParfume = await parfiumSchema.findAll({
            attributes: { exclude: ['updatedAt'] }
        });

        if (!allParfume.length) {
            return res.status(404).json({
                success: false,
                message: "No objects found",
            });
        }

        return res.json({
            success: true,
            data: allParfume
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.message
        });
    }
}

function getOne(req, res) {
    return res.json({
        success: true,
        message: "Successfully found object",
        data: req.parfume,
    });
}

async function updateProduct(req, res) {
    try {
        const updateSchema = z.object({
            title: z.string().max(100).optional(),
            description: z.string().optional(),
            complated: z.boolean().optional(),
            priority: z.enum(['low', 'medium', 'high']).optional(),
            dueDate: z.string().nullable().optional(),
        });

        const validateBody = updateSchema.safeParse(req.body);

        if (!validateBody.success) {
            return res.status(400).json({
                success: false,
                errors: validateBody.error.errors,
            });
        }

        const [updatedRows] = await parfiumSchema.update(validateBody.data, {
            where: { id: req.params.productId }
        });

        if (updatedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found or nothing to update'
            });
        }

        return res.json({
            success: true,
            message: 'Product has been updated'
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        });
    }
}
async function deleteProduct(req, res) {
    try {
        const deletedRows = await parfiumSchema.destroy({
            where: { id: req.params.productId }
        });

        if (deletedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Product has been deleted successfully',
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            error: error.message
        });
    }
}


module.exports = { addService, getAll, getOne, updateProduct, deleteProduct };