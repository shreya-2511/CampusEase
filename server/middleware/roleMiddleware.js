// Role-based authorization
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Access denied. Required role: ${roles.join(' or ')}` 
      });
    }

    next();
  };
};

// Check if user owns the resource or is faculty
exports.checkOwnershipOrRole = (resourceField = 'userId') => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    // Faculty can access anything
    if (req.user.role === 'faculty') {
      return next();
    }

    // Students can only access their own resources
    const resourceOwnerId = req.params[resourceField] || req.body[resourceField];
    if (resourceOwnerId && resourceOwnerId.toString() === req.user._id.toString()) {
      return next();
    }

    return res.status(403).json({ 
      message: 'You can only access your own resources' 
    });
  };
};

