module.exports = (roles) => {
  return (req, res, next) => {
    const role = req.headers.role;

    // role hi nahi bheja
    if (!role) {
      return res.status(401).json({ message: "Role missing ❌" });
    }

    // allowed role nahi hai
    if (!roles.includes(role)) {
      return res.status(403).json({ message: "Access Denied ❌" });
    }

    next();
  };
};
