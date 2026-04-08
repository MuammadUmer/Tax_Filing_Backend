// 1 For Super Admin
// 2 For Administrator
// 3 For Employee (Ours Employee)
// 4 For Organizations
// 5 For Organizations Eployee
// 6 For Normal Users

exports.validateRole = (validRoles) => {
    return (req, res, next) => {
        console.log(req.user)
        if (req.user.role === null || !req.user.role) {
            return res.status(401).send({ stutus: 401, message: "Unauthorized" })
        }
        if (req.user.role === 1) {
            console.log("user with role 1 assessed")
            return next()
        }
        if (validRoles.includes(req.user.role)) {
            console.log("user with role assessed id= " + req.user.role)
            return next();
        }
        return res.status(403).send({ stutus: 403, message: "Forbidden" });
    }

};
