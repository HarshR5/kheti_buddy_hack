const User = require("../models/user.model");
const jwt =require("jsonwebtoken");

const deleteUser = async (req, res) => {
    try {
        // req.user is added by the protect middleware
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        await User.findByIdAndDelete(req.user._id);

        // Clear authentication cookie
        res.clearCookie("token");
        //  so that even after delting himself he can acess the website 
        

        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
        // to the frontend they can show this on the browser ;

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { deleteUser };