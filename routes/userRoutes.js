module.exports = function (roles = []) {
    return (req, res, next) => {
      const userRole = req.headers['role'];
  
      console.log('Incoming role:', userRole);
      console.log('Allowed roles:', roles);
  
      if (!userRole || !roles.includes(userRole)) {
        return res.status(403).json({ message: 'Access Denied ❌' });
      }
  
      next();
    };
  };
  