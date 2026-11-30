// middleware/requireRole.js
export const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Role '${req.user.role}' is not allowed`,
      });
    }

    next();
  };
};



// const requireRole = (...allowedRoles) => {
//     return (req, res, next) => {
//       if (!req.user) {
//         return res.status(401).json({ message: "Unauthorized" });
//       }
  
//       if (!allowedRoles.includes(req.user.role)) {
//         return res.status(403).json({ message: "Forbidden" });
//       }
  
//       next();
//     };
//   };
  
//   export default requireRole;