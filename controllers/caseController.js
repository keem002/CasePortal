const Case = require('../models/case');

/**
 * CLIENT → File a case
 */
exports.fileCase = async (req, res) => {
    try {
        const { title, description } = req.body;

        const newCase = await Case.create({
            title,
            description,
            client_id: req.user.id,
            status: 'Pending'
        });

        res.status(201).json({
            message: "Case filed successfully",
            case: newCase
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

/**
 * LAWYER → Accept a case
 */
exports.acceptCase = async (req, res) => {
    try {
        const { caseId } = req.params;

        const existingCase = await Case.findByPk(caseId);
        if (!existingCase) {
            return res.status(404).json({ message: "Case not found" });
        }

        if (existingCase.status !== 'Pending') {
            return res.status(400).json({ message: "Case already processed" });
        }

        existingCase.lawyer_id = req.user.id;
        existingCase.status = 'Accepted';
        await existingCase.save();

        res.json({ message: "Case accepted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
