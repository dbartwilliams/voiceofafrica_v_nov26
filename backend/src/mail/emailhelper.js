export const getPublicUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    userAvatar: user.userAvatar,
    role: user.role,
    isVerified: user.isVerified,
    lastLogin: user.lastLogin,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
});