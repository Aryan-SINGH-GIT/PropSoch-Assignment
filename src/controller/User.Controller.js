const { User } = require('../models/index.model')

exports.updateProfile = async (req, res) => {
    try {
        const { userId, email, currency } = req.body;
        const user = await User.findByPk(userId)

        if (!user) return res.status(404).json({ message: "User not found" })

        await user.update({ email, currency });
        res.json({ message: "Profile updated successfully", user })


    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.deleteAccount = async (req, res) => {
    try {
        const { userId } = req.body;
        await User.destroy({ where: { id: userId } })
        res.json({ message: "Account deleted" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}