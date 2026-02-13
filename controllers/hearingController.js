const db = require('../config/db');

/**
 * JUDGE → Schedule hearing
 */
exports.scheduleHearing = async (req, res) => {
    try {
        const { case_id, hearing_date, time_slot, court_room } = req.body;

        const sql = `
            INSERT INTO hearings (case_id, hearing_date, time_slot, court_room)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [case_id, hearing_date, time_slot, court_room],
            (err) => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(400).json({
                            message: "This time slot is already booked"
                        });
                    }
                    return res.status(500).json(err);
                }

                // Update case status
                db.query(
                    "UPDATE cases SET status='Scheduled', judge_id=? WHERE id=?",
                    [req.user.id, case_id]
                );

                res.json({ message: "Hearing scheduled successfully" });
            }
        );
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

