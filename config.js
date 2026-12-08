
module.exports = {
    //AWS_ACCESS_KEY_ID: "AKIAIMNOXYZ123456789"
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID || "",
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY || "",
    STRIPE_API_TOKEN: process.env.STRIPE_API_TOKEN || ""
};
